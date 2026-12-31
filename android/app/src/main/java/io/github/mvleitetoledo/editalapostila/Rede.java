package io.github.mvleitetoledo.editalapostila;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import android.annotation.TargetApi;
import android.content.Context;
import android.net.http.HttpEngine;
import android.os.Build;

import java.net.HttpURLConnection;
import java.net.URL;
import java.net.UnknownHostException;
import java.util.Locale;

/** Baixa um arquivo público da internet para a pasta temporária do aplicativo. Só usa GET e nunca envia dados da pessoa. */
final class Rede {
    static final class Resposta {
        int codigo;
        String url, tipo = "", nome = "";
        int tentativa = 1;
    }

    private Rede() { }

    /** Links "http" são tentados primeiro em "https"; o endereço original só é usado se o site não atender em "https". */
    private static Resposta baixa(String endereco, File destino, long limite, String agente, String cookies, String origem, HttpEngine motor, int espera) throws IOException {
        if (endereco.toLowerCase(Locale.ROOT).startsWith("http://")) {
            try {
                Resposta r = segue("https://" + endereco.substring(7), destino, limite, agente, cookies, origem, motor, espera);
                if (r.codigo < 400) return r;
            } catch (IOException e) {
                if (e instanceof Grande) throw e;
            }
        }
        return segue(endereco, destino, limite, agente, cookies, origem, motor, espera);
    }

    static final class Grande extends IOException {
        Grande() { super("grande"); }
    }

    /**
     * Alguns sites aceitam a ligação e não respondem. Em vez de esperar 45 segundos e desistir, tenta de novo com uma
     * ligação nova; no Android 14 ou mais novo, a segunda tentativa usa o mesmo motor de rede do Chrome.
     */
    static Resposta insiste(Context tela, String endereco, File destino, long limite, String agente, String cookies, String origem) throws IOException {
        IOException primeira = null;
        for (int n = 1; n <= 3; n++) {
            try {
                HttpEngine motor = n == 2 && Build.VERSION.SDK_INT >= 34 ? chrome(tela) : null;
                try {
                    Resposta r = baixa(endereco, destino, limite, agente, cookies, origem, motor, n == 1 ? 12000 : 25000);
                    r.tentativa = n;
                    return r;
                } finally {
                    if (motor != null) desliga(motor);
                }
            } catch (Grande | UnknownHostException e) {
                throw e;
            } catch (IOException e) {
                if (primeira == null) primeira = e;
            }
        }
        throw primeira;
    }

    @TargetApi(34)
    private static HttpEngine chrome(Context tela) {
        try {
            return new HttpEngine.Builder(tela.getApplicationContext()).build();
        } catch (RuntimeException | LinkageError e) {
            return null;
        }
    }

    @TargetApi(34)
    private static void desliga(HttpEngine motor) {
        try {
            motor.shutdown();
        } catch (IllegalStateException e) {
            // ainda há um pedido terminando; o sistema encerra depois
        }
    }

    @TargetApi(34)
    private static HttpURLConnection liga(HttpEngine motor, URL u) throws IOException {
        return (HttpURLConnection) motor.openConnection(u);
    }

    private static Resposta segue(String endereco, File destino, long limite, String agente, String cookies, String origem, HttpEngine motor, int espera) throws IOException {
        URL u = new URL(endereco);
        String casa = u.getHost();
        for (int salto = 0; salto < 8; salto++) {
            String p = u.getProtocol();
            if (!"http".equals(p) && !"https".equals(p)) throw new IOException("endereço não aceito");
            HttpURLConnection c = motor != null ? liga(motor, u) : (HttpURLConnection) u.openConnection();
            try {
                c.setInstanceFollowRedirects(false);
                c.setConnectTimeout(12000);
                c.setReadTimeout(espera);
                c.setRequestProperty("User-Agent", agente);
                c.setRequestProperty("Accept-Language", "pt-BR,pt;q=0.9");
                c.setRequestProperty("Accept", "*/*");
                if (origem != null) c.setRequestProperty("Referer", origem);
                if (cookies != null && casa.equals(u.getHost())) c.setRequestProperty("Cookie", cookies);
                int s = c.getResponseCode();
                String para = c.getHeaderField("Location");
                if (s >= 300 && s < 400 && para != null) {
                    u = new URL(u, para);
                    continue;
                }
                Resposta r = new Resposta();
                r.codigo = s;
                r.url = u.toString();
                if (c.getContentType() != null) r.tipo = c.getContentType();
                r.nome = nome(c.getHeaderField("Content-Disposition"), u);
                try (InputStream i = s >= 400 ? c.getErrorStream() : c.getInputStream(); OutputStream o = new FileOutputStream(destino)) {
                    byte[] b = new byte[65536];
                    long total = 0;
                    if (i != null) for (int n; (n = i.read(b)) > 0; ) {
                        total += n;
                        if (total > limite) throw new Grande();
                        o.write(b, 0, n);
                    }
                }
                return r;
            } finally {
                c.disconnect();
            }
        }
        throw new IOException("redirecionamentos demais");
    }

    private static String nome(String disposicao, URL u) {
        if (disposicao != null) {
            int i = disposicao.toLowerCase(Locale.ROOT).indexOf("filename=");
            if (i >= 0) return disposicao.substring(i + 9).split(";")[0].replace("\"", "").trim();
        }
        String c = u.getPath() == null ? "" : u.getPath();
        return c.substring(c.lastIndexOf('/') + 1);
    }
}
