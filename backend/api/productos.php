<?php
require_once __DIR__ . '/../config/headers.php';
require_once __DIR__ . '/../config/database.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    if ($method === 'GET') {
        $stmt = $pdo->query('SELECT * FROM productos ORDER BY id DESC');
        echo json_encode($stmt->fetchAll());
        exit;
    }

    $input = json_decode(file_get_contents('php://input'), true) ?? [];

    if ($method === 'POST') {
        foreach (['codigo', 'nombre', 'tipo_terminado'] as $field) {
            if (empty(trim((string)($input[$field] ?? '')))) {
                http_response_code(422);
                echo json_encode(['error' => "El campo {$field} es obligatorio."]);
                exit;
            }
        }
        $stmt = $pdo->prepare(
            'INSERT INTO productos (codigo,nombre,tipo_terminado,unidad,stock,stock_minimo,ubicacion)
             VALUES (:codigo,:nombre,:tipo,:unidad,:stock,:minimo,:ubicacion)'
        );
        $stmt->execute([
            ':codigo' => trim($input['codigo']),
            ':nombre' => trim($input['nombre']),
            ':tipo' => trim($input['tipo_terminado']),
            ':unidad' => $input['unidad'] ?? 'unidad',
            ':stock' => max(0, (int)($input['stock'] ?? 0)),
            ':minimo' => max(0, (int)($input['stock_minimo'] ?? 0)),
            ':ubicacion' => $input['ubicacion'] ?? null,
        ]);
        http_response_code(201);
        echo json_encode(['message' => 'Producto creado.', 'id' => (int)$pdo->lastInsertId()]);
        exit;
    }

    if ($method === 'PUT') {
        $id = (int)($input['id'] ?? 0);
        if ($id <= 0) {
            http_response_code(422);
            echo json_encode(['error' => 'Se requiere un id válido.']);
            exit;
        }
        $stmt = $pdo->prepare(
            'UPDATE productos SET codigo=:codigo,nombre=:nombre,tipo_terminado=:tipo,
             unidad=:unidad,stock_minimo=:minimo,ubicacion=:ubicacion WHERE id=:id'
        );
        $stmt->execute([
            ':codigo' => trim((string)($input['codigo'] ?? '')),
            ':nombre' => trim((string)($input['nombre'] ?? '')),
            ':tipo' => trim((string)($input['tipo_terminado'] ?? '')),
            ':unidad' => $input['unidad'] ?? 'unidad',
            ':minimo' => max(0, (int)($input['stock_minimo'] ?? 0)),
            ':ubicacion' => $input['ubicacion'] ?? null,
            ':id' => $id,
        ]);
        echo json_encode(['message' => 'Producto actualizado.']);
        exit;
    }

    if ($method === 'DELETE') {
        $id = (int)($_GET['id'] ?? 0);
        if ($id <= 0) {
            http_response_code(422);
            echo json_encode(['error' => 'Se requiere un id válido.']);
            exit;
        }
        $stmt = $pdo->prepare('DELETE FROM productos WHERE id = ?');
        $stmt->execute([$id]);
        echo json_encode(['message' => 'Producto eliminado.']);
        exit;
    }

    http_response_code(405);
    echo json_encode(['error' => 'Método no permitido.']);
} catch (PDOException $e) {
    http_response_code(400);
    echo json_encode(['error' => 'No se pudo procesar la solicitud. Verifica los datos y que el código no esté duplicado.']);
}
