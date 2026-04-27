package org.example;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;

public class Main {

    private static final int PORT = 8080;
    private static final String DEFAULT_FILE = "index.html";

    private static final Map<String, String> MIME = Map.of(
            "html", "text/html; charset=utf-8",
            "css",  "text/css; charset=utf-8",
            "js",   "application/javascript; charset=utf-8",
            "json", "application/json; charset=utf-8",
            "png",  "image/png",
            "jpg",  "image/jpeg",
            "jpeg", "image/jpeg",
            "svg",  "image/svg+xml",
            "ico",  "image/x-icon"
    );

    public static void main(String[] args) throws IOException {
        Path webRoot = resolveWebRoot();
        if (!Files.isDirectory(webRoot)) {
            System.err.println("Webapp directory not found: " + webRoot);
            System.exit(1);
        }

        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        server.createContext("/", exchange -> handle(exchange, webRoot));
        server.setExecutor(null);
        server.start();

        System.out.println("TravelApp running at http://localhost:" + PORT + "/");
        System.out.println("Serving: " + webRoot.toAbsolutePath());
    }

    private static Path resolveWebRoot() {
        Path cwd = Paths.get("").toAbsolutePath();
        Path candidate = cwd.resolve("src/main/webapp");
        if (Files.isDirectory(candidate)) return candidate;
        // Fallback if launched from a different working directory
        Path parentCandidate = cwd.getParent() == null ? null : cwd.getParent().resolve("src/main/webapp");
        if (parentCandidate != null && Files.isDirectory(parentCandidate)) return parentCandidate;
        return candidate;
    }

    private static void handle(HttpExchange exchange, Path webRoot) throws IOException {
        String rawPath = exchange.getRequestURI().getPath();
        String path = rawPath.equals("/") ? "/" + DEFAULT_FILE : rawPath;

        Path file = webRoot.resolve(path.substring(1)).normalize();
        if (!file.startsWith(webRoot)) {
            sendText(exchange, 403, "Forbidden");
            return;
        }

        if (Files.isDirectory(file)) {
            file = file.resolve(DEFAULT_FILE);
        }

        if (!Files.isRegularFile(file)) {
            sendText(exchange, 404, "Not Found: " + rawPath);
            return;
        }

        byte[] body = Files.readAllBytes(file);
        exchange.getResponseHeaders().set("Content-Type", contentType(file));
        exchange.getResponseHeaders().set("Cache-Control", "no-store");
        exchange.sendResponseHeaders(200, body.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(body);
        }
    }

    private static String contentType(Path file) {
        String name = file.getFileName().toString();
        int dot = name.lastIndexOf('.');
        if (dot < 0) return "application/octet-stream";
        return MIME.getOrDefault(name.substring(dot + 1).toLowerCase(), "application/octet-stream");
    }

    private static void sendText(HttpExchange exchange, int code, String text) throws IOException {
        byte[] body = text.getBytes();
        exchange.getResponseHeaders().set("Content-Type", "text/plain; charset=utf-8");
        exchange.sendResponseHeaders(code, body.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(body);
        }
    }
}