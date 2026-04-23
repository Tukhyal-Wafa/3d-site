<?php
include 'config.php';

$user = authenticate();
if (!$user) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Authentication required']);
    exit;
}

$query = "SELECT c.id as cart_id, p.id as product_id, p.name, p.price, p.discount_price, MIN(pi.image_url) as image_url, IFNULL(p.discount_price, p.price) as effective_price, c.quantity, IFNULL(p.discount_price, p.price) * c.quantity as total FROM cart c JOIN products p ON c.product_id = p.id LEFT JOIN product_images pi ON pi.product_id = p.id WHERE c.user_id = ? GROUP BY c.id";
$stmt = $conn->prepare($query);
$stmt->bind_param('i', $user['id']);
$stmt->execute();
$result = $stmt->get_result();

$cart = [];
while ($row = $result->fetch_assoc()) {
    $cart[] = $row;
}

echo json_encode($cart);
?>
