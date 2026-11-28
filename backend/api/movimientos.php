<?php
require_once __DIR__ . '/../config/headers.php';
require_once __DIR__ . '/../config/database.php';

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $sql = 'SELECT m.*, p.codigo, p.nombre FROM movimientos m
                INNER JOIN productos p ON p.id=m.producto_id
                ORDER BY m.id DESC';
        echo json_encode($pdo->query($sql)->fetchAll());
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['error' => 'Método no permitido.']);
        exit;
    }

    $data = json_decode(file_get_contents('php://input'), true) ?? [];
    $productoId = (int)($data['producto_id'] ?? 0);
    $cantidad = (int)($data['cantidad'] ?? 0);
    $tipo = $data['tipo'] ?? '';
    if ($productoId <= 0 || $cantidad <= 0 || !in_array($tipo, ['ENTRADA','SALIDA'], true)) {
        http_response_code(422);
        echo json_encode(['error' => 'Producto, tipo y cantidad válida son obligatorios.']);
        exit;
    }

    $pdo->beginTransaction();
    $stmt = $pdo->prepare('SELECT stock FROM productos WHERE id=? FOR UPDATE');
    $stmt->execute([$productoId]);
    $producto = $stmt->fetch();
    if (!$producto) {
        throw new RuntimeException('Producto no encontrado.');
    }

    $antes = (int)$producto['stock'];
    $despues = $tipo === 'ENTRADA' ? $antes + $cantidad : $antes - $cantidad;
    if ($despues < 0) {
        $pdo->rollBack();
        http_response_code(409);
        echo json_encode(['error' => 'No hay stock suficiente para esta salida.']);
        exit;
    }

    $update = $pdo->prepare('UPDATE productos SET stock=? WHERE id=?');
    $update->execute([$despues, $productoId]);
    $insert = $pdo->prepare(
        'INSERT INTO movimientos (producto_id,tipo,cantidad,stock_antes,stock_despues,observacion)
         VALUES (?,?,?,?,?,?)'
    );
    $insert->execute([$productoId,$tipo,$cantidad,$antes,$despues,$data['observacion'] ?? null]);
    $pdo->commit();

    echo json_encode(['message' => 'Movimiento registrado.', 'stock_despues' => $despues]);
} catch (Throwable $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    http_response_code(400);
    echo json_encode(['error' => 'No se pudo registrar el movimiento.']);
}
