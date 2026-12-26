package io.github.mvleitetoledo.editalapostila;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Collections;

/** Mostra as páginas guardadas dentro do aplicativo e cuida do que só o Android faz: escolher, salvar e abrir links. */
public class Tela extends Activity {
    /** Endereço fictício e seguro: é atendido só pelos arquivos do aplicativo, nunca pela internet. */
    private static final String CASA = "app.invalid", INICIO = "https://" + CASA + "/index.html";
    private static final int ESCOLHER = 1, SALVAR = 2;

    private WebView web;
    private ValueCallback<Uri[]> escolha;
    private File pronto;
    private String nome, tipo;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        pronto = new File(getCacheDir(), "para-salvar");
        if (b != null) { nome = b.getString("nome"); tipo = b.getString("tipo"); }
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.fundo));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        web.addJavascriptInterface(new Ponte(), "Android");
        web.setWebViewClient(new Paginas());
        web.setWebChromeClient(new Arquivos());
        FrameLayout caixa = new FrameLayout(this);
        caixa.setBackgroundColor(getColor(R.color.fundo));
        caixa.addView(web);
        caixa.setOnApplyWindowInsetsListener(this::margens);
        setContentView(caixa);
        web.loadUrl(INICIO);
    }

    /** Mantém o app longe da câmera, das barras do sistema e do teclado. */
    private WindowInsets margens(View v, WindowInsets w) {
        if (Build.VERSION.SDK_INT >= 30) {
            Insets i = w.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        }
        v.setPadding(w.getSystemWindowInsetLeft(), w.getSystemWindowInsetTop(), w.getSystemWindowInsetRight(), w.getSystemWindowInsetBottom());
        return w.consumeSystemWindowInsets();
    }

    private class Paginas extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!CASA.equals(u.getHost())) return nada();
            try {
                String c = u.getPath() == null || u.getPath().length() < 2 ? "index.html" : u.getPath().substring(1);
                String m = mime(c);
                return new WebResourceResponse(m, m.startsWith("text/") ? "utf-8" : null, getAssets().open(c));
            } catch (IOException e) {
                return nada();
            }
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (CASA.equals(u.getHost())) return false;
            if (!"http".equals(u.getScheme()) && !"https".equals(u.getScheme())) return true;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE));
            } catch (ActivityNotFoundException e) {
                Toast.makeText(Tela.this, R.string.sem_navegador, Toast.LENGTH_LONG).show();
            }
            return true;
        }
    }

    private static WebResourceResponse nada() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    private static String mime(String c) {
        if (c.endsWith(".html")) return "text/html";
        if (c.endsWith(".js")) return "text/javascript";
        if (c.endsWith(".woff2")) return "font/woff2";
        if (c.endsWith(".ttf")) return "font/ttf";
        return "application/octet-stream";
    }

    private class Arquivos extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> resposta, FileChooserParams p) {
            if (escolha != null) escolha.onReceiveValue(null);
            escolha = resposta;
            Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*")
                .putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"application/pdf", "text/*", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"})
                .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
            try {
                startActivityForResult(i, ESCOLHER);
                return true;
            } catch (ActivityNotFoundException e) {
                escolha = null;
                return false;
            }
        }
    }

    /** A página manda o arquivo em partes; depois a pessoa escolhe onde salvar. */
    private class Ponte {
        private boolean ok;

        @JavascriptInterface
        public synchronized void comeca(String n, String t) {
            nome = n;
            tipo = t;
            ok = !pronto.exists() || pronto.delete();
        }

        @JavascriptInterface
        public synchronized void parte(String b64) {
            if (!ok) return;
            try (OutputStream o = new FileOutputStream(pronto, true)) {
                o.write(Base64.decode(b64, Base64.DEFAULT));
            } catch (IOException e) {
                ok = false;
            }
        }

        @JavascriptInterface
        public synchronized void salva() {
            boolean vai = ok && pronto.exists();
            runOnUiThread(() -> {
                if (!vai) { avisa("erro"); return; }
                try {
                    startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(tipo).putExtra(Intent.EXTRA_TITLE, nome), SALVAR);
                } catch (ActivityNotFoundException e) {
                    avisa("erro");
                }
            });
        }
    }

    private void avisa(String r) {
        web.evaluateJavascript("window.arquivoSalvo&&arquivoSalvo('" + r + "')", null);
    }

    @Override
    protected void onActivityResult(int pedido, int resultado, Intent d) {
        super.onActivityResult(pedido, resultado, d);
        if (pedido == ESCOLHER && escolha != null) {
            escolha.onReceiveValue(resultado == RESULT_OK ? escolhidos(d) : null);
            escolha = null;
        } else if (pedido == SALVAR) {
            Uri destino = resultado == RESULT_OK && d != null ? d.getData() : null;
            if (destino == null) { avisa("cancelado"); return; }
            new Thread(() -> {
                String r = "ok";
                try (InputStream i = new FileInputStream(pronto); OutputStream o = getContentResolver().openOutputStream(destino, "wt")) {
                    if (o == null) throw new IOException("sem destino");
                    byte[] b = new byte[65536];
                    for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n);
                } catch (IOException | SecurityException e) {
                    r = "erro";
                }
                if (!pronto.delete()) pronto.deleteOnExit();
                String fim = r;
                runOnUiThread(() -> avisa(fim));
            }).start();
        }
    }

    private static Uri[] escolhidos(Intent d) {
        if (d == null) return null;
        ClipData c = d.getClipData();
        if (c == null) return d.getData() == null ? null : new Uri[]{d.getData()};
        Uri[] u = new Uri[c.getItemCount()];
        for (int i = 0; i < u.length; i++) u[i] = c.getItemAt(i).getUri();
        return u;
    }

    @Override
    protected void onSaveInstanceState(Bundle b) {
        super.onSaveInstanceState(b);
        b.putString("nome", nome);
        b.putString("tipo", tipo);
    }

    @Override
    @SuppressWarnings("deprecation")
    @android.annotation.SuppressLint("GestureBackNavigation")
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.voltar&&voltar())", r -> { if (!"true".equals(r)) finish(); });
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
