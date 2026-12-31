package io.github.mvleitetoledo.editalapostila;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.CookieManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.IOException;
import java.util.Locale;

/** Navegador simples: a pessoa procura a prova ou o edital, e cada PDF tocado é guardado para o aplicativo ler. As páginas não têm acesso ao aplicativo. */
public class Navegador extends Activity {
    static final String ENDERECO = "endereco", ARQUIVOS = "arquivos";

    private WebView web;
    private TextView titulo;
    private Button usar;
    private JSONArray arquivos = new JSONArray();
    private int baixando;

    @Override
    @SuppressLint("SetJavaScriptEnabled")
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (b != null) try { arquivos = new JSONArray(b.getString(ARQUIVOS, "[]")); } catch (JSONException e) { arquivos = new JSONArray(); }
        int m = Math.round(8 * getResources().getDisplayMetrics().density);
        LinearLayout tela = new LinearLayout(this), barra = new LinearLayout(this);
        tela.setOrientation(LinearLayout.VERTICAL);
        tela.setBackgroundColor(getColor(R.color.fundo));
        barra.setGravity(Gravity.CENTER_VERTICAL);
        barra.setPadding(m, 0, m, 0);
        Button fecha = new Button(this, null, android.R.attr.borderlessButtonStyle);
        fecha.setText(R.string.fechar);
        fecha.setOnClickListener(v -> termina());
        titulo = new TextView(this);
        titulo.setSingleLine(true);
        titulo.setEllipsize(TextUtils.TruncateAt.END);
        usar = new Button(this);
        usar.setOnClickListener(v -> termina());
        barra.addView(fecha);
        barra.addView(titulo, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1));
        barra.addView(usar);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!"http".equals(u.getScheme()) && !"https".equals(u.getScheme())) return true;
                String c = u.getPath() == null ? "" : u.getPath().toLowerCase(Locale.ROOT);
                if (!r.isForMainFrame() || !c.endsWith(".pdf")) return false;
                guarda(u.toString());
                return true;
            }

            @Override
            public void onPageStarted(WebView v, String u, Bitmap i) { titulo.setText(Uri.parse(u).getHost()); }
        });
        web.setDownloadListener((u, agente, disposicao, tipo, tamanho) -> guarda(u));
        tela.addView(barra);
        tela.addView(web, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1));
        tela.setOnApplyWindowInsetsListener(this::margens);
        setContentView(tela);
        conta();
        if (b == null || web.restoreState(b) == null) web.loadUrl(String.valueOf(getIntent().getStringExtra(ENDERECO)));
    }

    private WindowInsets margens(View v, WindowInsets w) {
        if (Build.VERSION.SDK_INT >= 30) {
            Insets i = w.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        }
        v.setPadding(w.getSystemWindowInsetLeft(), w.getSystemWindowInsetTop(), w.getSystemWindowInsetRight(), w.getSystemWindowInsetBottom());
        return w.consumeSystemWindowInsets();
    }

    private void guarda(String u) {
        if (!u.startsWith("http")) { Toast.makeText(this, R.string.nao_baixou, Toast.LENGTH_LONG).show(); return; }
        for (int i = 0; i < arquivos.length(); i++) if (u.equals(arquivos.optJSONObject(i).optString("pedido"))) return;
        String id = "n" + Long.toString(System.nanoTime(), 36), agente = web.getSettings().getUserAgentString(), cookies = CookieManager.getInstance().getCookie(u), origem = web.getUrl();
        File f = Tela.daRede(this, id);
        baixando++;
        conta();
        new Thread(() -> {
            JSONObject o = null;
            try {
                Rede.Resposta r = Rede.insiste(this, u, f, Tela.LIMITE, agente, cookies, origem);
                if (r.codigo < 400 && f.length() > 500 && !r.tipo.contains("html")) o = new JSONObject().put("id", id).put("pedido", u).put("url", r.url).put("nome", r.nome);
            } catch (IOException | JSONException e) {
                o = null;
            }
            JSONObject fim = o;
            runOnUiThread(() -> {
                baixando--;
                if (fim != null) arquivos.put(fim);
                conta();
                Toast.makeText(getApplicationContext(), fim != null ? R.string.guardado : R.string.nao_baixou, Toast.LENGTH_LONG).show();
            });
        }).start();
    }

    private void conta() {
        int n = arquivos.length();
        usar.setEnabled(n > 0 && baixando == 0);
        usar.setText(baixando > 0 ? getString(R.string.baixando) : n == 0 ? getString(R.string.toque_no_pdf) : getResources().getQuantityString(R.plurals.usar, n, n));
    }

    private void termina() {
        setResult(RESULT_OK, new Intent().putExtra(ARQUIVOS, arquivos.toString()));
        finish();
    }

    @Override
    protected void onSaveInstanceState(Bundle b) {
        super.onSaveInstanceState(b);
        web.saveState(b);
        b.putString(ARQUIVOS, arquivos.toString());
    }

    @Override
    @SuppressWarnings("deprecation")
    @SuppressLint("GestureBackNavigation")
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else termina();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
