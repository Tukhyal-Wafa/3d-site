<?php
include 'config.php';

$query = "SELECT p.*, MIN(pi.image_url) as image_url FROM products p LEFT JOIN product_images pi ON pi.product_id = p.id GROUP BY p.id ORDER BY p.created_at DESC";
$result = $conn->query($query);

$products = [];
while ($row = $result->fetch_assoc()) {
    $products[] = $row;
}

echo json_encode($products);
?>
