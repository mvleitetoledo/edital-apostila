package io.github.mvleitetoledo.editalapostila;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Locale;

/** Baixa um arquivo público da internet para a pasta temporária do aplicativo. Só usa GET e nunca envia dados da pessoa. */
final class Rede {
    static final class Resposta {
        int codigo;
        String url, tipo = "", nome = "";
    }

    private Rede() { }

    /** Links "http" são tentados primeiro em "https"; o endereço original só é usado se o site não atender em "https". */
    static Resposta baixa(String endereco, File destino, long limite, String agente, String cookies, String origem) throws IOException {
        if (endereco.toLowerCase(Locale.ROOT).startsWith("http://")) {
            try {
                Resposta r = segue("https://" + endereco.substring(7), destino, limite, agente, cookies, origem);
                if (r.codigo < 400) return r;
            } catch (IOException e) {
                if (e instanceof Grande) throw e;
            }
        }
        return segue(endereco, destino, limite, agente, cookies, origem);
    }

    static final class Grande extends IOException {
        Grande() { super("grande"); }
    }

    private static Resposta segue(String endereco, File destino, long limite, String agente, String cookies, String origem) throws IOException {
        URL u = new URL(endereco);
        String casa = u.getHost();
        for (int salto = 0; salto < 8; salto++) {
            String p = u.getProtocol();
            if (!"http".equals(p) && !"https".equals(p)) throw new IOException("endereço não aceito");
            HttpURLConnection c = (HttpURLConnection) u.openConnection();
            try {
                c.setInstanceFollowRedirects(false);
                c.setConnectTimeout(20000);
                c.setReadTimeout(45000);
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
