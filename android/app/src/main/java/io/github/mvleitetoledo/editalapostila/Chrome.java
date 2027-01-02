package io.github.mvleitetoledo.editalapostila;

import android.annotation.TargetApi;
import android.content.Context;
import android.net.http.HttpEngine;
import android.net.http.HttpException;
import android.net.http.UrlRequest;
import android.net.http.UrlResponseInfo;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.SocketTimeoutException;
import java.net.URL;
import java.nio.ByteBuffer;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

/** Segunda tentativa de um download, com o motor de rede do Chrome que vem no Android 14 ou mais novo. Sem resposta, desiste sozinha. */
@TargetApi(34)
final class Chrome {
    private static final int PARADO = 15, TOTAL = 90;
    private static final Object ANDOU = new Object(), FIM = new Object();
    private static HttpEngine motor;

    private Chrome() { }

    private static synchronized HttpEngine motor(Context c) {
        if (motor == null) motor = new HttpEngine.Builder(c.getApplicationContext()).build();
        return motor;
    }

    static Rede.Resposta baixa(Context tela, String endereco, File destino, long limite, String agente, String cookies, String origem) throws IOException {
        ExecutorService fila = Executors.newSingleThreadExecutor();
        LinkedBlockingQueue<Object> avisos = new LinkedBlockingQueue<>();
        Rede.Resposta r = new Rede.Resposta();
        UrlRequest pedido = null;
        try (OutputStream o = new FileOutputStream(destino)) {
            UrlRequest.Builder b = motor(tela).newUrlRequestBuilder(endereco, fila, new UrlRequest.Callback() {
                private long total;

                @Override
                public void onRedirectReceived(UrlRequest q, UrlResponseInfo i, String para) {
                    avisos.add(ANDOU);
                    q.followRedirect();
                }

                @Override
                public void onResponseStarted(UrlRequest q, UrlResponseInfo i) throws IOException {
                    avisos.add(ANDOU);
                    r.codigo = i.getHttpStatusCode();
                    r.url = i.getUrl();
                    String t = cabeca(i, "content-type");
                    if (t != null) r.tipo = t;
                    r.nome = Rede.nome(cabeca(i, "content-disposition"), new URL(r.url));
                    q.read(ByteBuffer.allocateDirect(65536));
                }

                @Override
                public void onReadCompleted(UrlRequest q, UrlResponseInfo i, ByteBuffer b) throws IOException {
                    avisos.add(ANDOU);
                    b.flip();
                    byte[] parte = new byte[b.remaining()];
                    b.get(parte);
                    total += parte.length;
                    if (total > limite) {
                        avisos.add(new Rede.Grande());
                        q.cancel();
                        return;
                    }
                    o.write(parte);
                    b.clear();
                    q.read(b);
                }

                @Override
                public void onSucceeded(UrlRequest q, UrlResponseInfo i) { avisos.add(FIM); }

                @Override
                public void onFailed(UrlRequest q, UrlResponseInfo i, HttpException e) { avisos.add(e); }

                @Override
                public void onCanceled(UrlRequest q, UrlResponseInfo i) { avisos.add(new IOException("cancelado")); }
            });
            b.addHeader("User-Agent", agente).addHeader("Accept-Language", "pt-BR,pt;q=0.9").addHeader("Accept", "*/*");
            if (origem != null) b.addHeader("Referer", origem);
            if (cookies != null) b.addHeader("Cookie", cookies);
            pedido = b.build();
            pedido.start();
            long prazo = System.nanoTime() + TimeUnit.SECONDS.toNanos(TOTAL);
            while (true) {
                Object a = avisos.poll(PARADO, TimeUnit.SECONDS);
                if (a == FIM) return r;
                if (a instanceof IOException) throw (IOException) a;
                if (a == null || System.nanoTime() > prazo) throw new SocketTimeoutException("timeout");
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IOException("interrompido");
        } catch (RuntimeException | LinkageError e) {
            throw new IOException(String.valueOf(e.getMessage()), e);
        } finally {
            if (pedido != null) pedido.cancel();
            fila.shutdown();
        }
    }

    private static String cabeca(UrlResponseInfo i, String nome) {
        for (Map.Entry<String, List<String>> e : i.getHeaders().getAsMap().entrySet()) if (nome.equalsIgnoreCase(e.getKey()) && !e.getValue().isEmpty()) return e.getValue().get(0);
        return null;
    }
}
