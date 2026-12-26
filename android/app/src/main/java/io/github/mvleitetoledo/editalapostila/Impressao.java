package io.github.mvleitetoledo.editalapostila;

import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.ParcelFileDescriptor;
import android.print.PageRange;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintDocumentInfo;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;

/** Entrega ao Android o PDF já diagramado, com as margens de encadernação prontas. */
final class Impressao extends PrintDocumentAdapter {
    private final File pdf;
    private final String nome;

    Impressao(File pdf, String nome) {
        this.pdf = pdf;
        this.nome = nome;
    }

    @Override
    public void onLayout(PrintAttributes antes, PrintAttributes agora, CancellationSignal para, LayoutResultCallback r, Bundle b) {
        if (para.isCanceled()) r.onLayoutCancelled();
        else r.onLayoutFinished(new PrintDocumentInfo.Builder(nome).setContentType(PrintDocumentInfo.CONTENT_TYPE_DOCUMENT).setPageCount(PrintDocumentInfo.PAGE_COUNT_UNKNOWN).build(), !agora.equals(antes));
    }

    @Override
    public void onWrite(PageRange[] paginas, ParcelFileDescriptor destino, CancellationSignal para, WriteResultCallback r) {
        try (InputStream i = new FileInputStream(pdf); OutputStream o = new FileOutputStream(destino.getFileDescriptor())) {
            byte[] b = new byte[65536];
            for (int n; (n = i.read(b)) > 0 && !para.isCanceled(); ) o.write(b, 0, n);
            if (para.isCanceled()) r.onWriteCancelled(); else r.onWriteFinished(new PageRange[]{PageRange.ALL_PAGES});
        } catch (IOException e) {
            r.onWriteFailed(null);
        }
    }
}
