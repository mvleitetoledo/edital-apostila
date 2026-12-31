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
import android.print.PrintAttributes;
import android.print.PrintManager;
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

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.SocketTimeoutException;
import java.util.Collections;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

import javax.net.ssl.SSLException;

/** Mostra as páginas guardadas dentro do aplicativo e cuida do que só o Android faz: escolher, salvar e abrir links. */
public class Tela extends Activity {
    /** Endereço fictício e seguro: é atendido só pelos arquivos do aplicativo, nunca pela internet. */
    private static final String CASA = "app.invalid", INICIO = "https://" + CASA + "/index.html";
    private static final int ESCOLHER = 1, SALVAR = 2, NAVEGAR = 3;
    /** Maior arquivo aceito da internet: 60 MB. */
    static final long LIMITE = 60L << 20;

    private final ExecutorService fila = Executors.newFixedThreadPool(3);
    private String agente;

    private WebView web;
    private ValueCallback<Uri[]> escolha;
    /** Últimos arquivos escolhidos, na ordem em que a página os recebeu. */
    private volatile Uri[] ultimos = new Uri[0];
    private File pronto;
    private String nome, tipo;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        pronto = new File(getCacheDir(), "para-salvar");
        if (b == null) limpa();
        if (b != null) { nome = b.getString("nome"); tipo = b.getString("tipo"); }
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.fundo));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        agente = s.getUserAgentString();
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
                if (u.getPath() != null && u.getPath().startsWith("/rede/")) return new WebResourceResponse("application/octet-stream", null, new FileInputStream(daRede(Tela.this, u.getLastPathSegment())));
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

    /** Arquivo baixado pela página, com um nome escolhido por ela; só letras e números, para não sair da pasta. */
    static File daRede(Activity a, String id) {
        File pasta = new File(a.getCacheDir(), "rede");
        if (!pasta.isDirectory() && !pasta.mkdirs()) pasta = a.getCacheDir();
        return new File(pasta, "r" + String.valueOf(id).replaceAll("[^A-Za-z0-9]", ""));
    }

    private void limpa() {
        File[] l = new File(getCacheDir(), "rede").listFiles();
        if (l != null) for (File f : l) if (!f.delete()) f.deleteOnExit();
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

        /** Baixa um endereço público e avisa a página, que lê o arquivo em /rede/id. */
        @JavascriptInterface
        public void busca(String id, String endereco) {
            fila.execute(() -> {
                JSONObject o = new JSONObject();
                try {
                    try {
                        Rede.Resposta r = Rede.insiste(Tela.this, endereco, daRede(Tela.this, id), LIMITE, agente, null, null);
                        o.put("codigo", r.codigo).put("url", r.url).put("tipo", r.tipo).put("nome", r.nome).put("tentativa", r.tentativa);
                    } catch (IOException | RuntimeException e) {
                        o.put("erro", e instanceof Rede.Grande ? "grande" : e instanceof SSLException ? "certificado" : e instanceof SocketTimeoutException ? "demora" : "rede").put("detalhe", String.valueOf(e.getMessage()));
                    }
                } catch (JSONException e) {
                    return;
                }
                chama("redeFim", id, o.toString());
            });
        }

        /** Copia para o app o arquivo que a pessoa escolheu, quando a página não consegue ler; ela lê em /rede/id. */
        @JavascriptInterface
        public void copia(String id, int indice) {
            fila.execute(() -> {
                JSONObject o = new JSONObject();
                Uri[] u = ultimos;
                try {
                    if (indice < 0 || indice >= u.length) throw new IOException("arquivo não está mais na lista");
                    try (InputStream i = getContentResolver().openInputStream(u[indice]); OutputStream s = new FileOutputStream(daRede(Tela.this, id))) {
                        if (i == null) throw new IOException("sem conteúdo");
                        byte[] b = new byte[65536];
                        long t = 0;
                        for (int n; (n = i.read(b)) > 0; ) {
                            if ((t += n) > LIMITE) throw new IOException("maior que 60 MB");
                            s.write(b, 0, n);
                        }
                    }
                } catch (IOException | RuntimeException e) {
                    try {
                        o.put("erro", "copia").put("detalhe", e.getClass().getSimpleName() + ": " + e.getMessage());
                    } catch (JSONException x) {
                        return;
                    }
                }
                chama("redeFim", id, o.toString());
            });
        }

        @JavascriptInterface
        public void esquece(String id) {
            File f = daRede(Tela.this, id);
            if (f.exists() && !f.delete()) f.deleteOnExit();
        }

        /** Abre o navegador de provas; os PDFs tocados voltam para a página. */
        @JavascriptInterface
        public void navega(String endereco) {
            if (endereco.startsWith("https://") || endereco.startsWith("http://")) runOnUiThread(() -> startActivityForResult(new Intent(Tela.this, Navegador.class).putExtra(Navegador.ENDERECO, endereco), NAVEGAR));
        }

        /** Imprime o PDF que a página acabou de mandar. */
        @JavascriptInterface
        public synchronized void imprime(String papel, boolean frenteEVerso) {
            boolean vai = ok && pronto.exists();
            runOnUiThread(() -> {
                PrintManager p = (PrintManager) getSystemService(PRINT_SERVICE);
                if (!vai || p == null) { avisa("erro"); return; }
                PrintAttributes.MediaSize m = "a5".equals(papel) ? PrintAttributes.MediaSize.ISO_A5 : "carta".equals(papel) ? PrintAttributes.MediaSize.NA_LETTER : PrintAttributes.MediaSize.ISO_A4;
                p.print(nome, new Impressao(pronto, nome), new PrintAttributes.Builder().setMediaSize(m).setMinMargins(PrintAttributes.Margins.NO_MARGINS).setDuplexMode(frenteEVerso ? PrintAttributes.DUPLEX_MODE_LONG_EDGE : PrintAttributes.DUPLEX_MODE_NONE).build());
                avisa("ok");
            });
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

    private void chama(String funcao, String... valores) {
        StringBuilder t = new StringBuilder();
        for (String v : valores) t.append(t.length() > 0 ? "," : "").append(JSONObject.quote(v));
        runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript("window." + funcao + "&&" + funcao + "(" + t + ")", null); });
    }

    private void avisa(String r) {
        web.evaluateJavascript("window.arquivoSalvo&&arquivoSalvo('" + r + "')", null);
    }

    @Override
    protected void onActivityResult(int pedido, int resultado, Intent d) {
        super.onActivityResult(pedido, resultado, d);
        if (pedido == ESCOLHER && escolha != null) {
            Uri[] u = resultado == RESULT_OK ? escolhidos(d) : null;
            if (u != null) ultimos = u;
            escolha.onReceiveValue(u);
            escolha = null;
        } else if (pedido == NAVEGAR) {
            chama("arquivosDoNavegador", resultado == RESULT_OK && d != null ? String.valueOf(d.getStringExtra(Navegador.ARQUIVOS)) : "[]");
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
        fila.shutdownNow();
        web.destroy();
        super.onDestroy();
    }
}
