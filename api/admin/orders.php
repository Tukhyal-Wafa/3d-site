<?php
include '../config.php';

$user = authenticate();
requireAdmin($user);

$query = "SELECT o.*, u.name as customer_name FROM orders o JOIN users u ON u.id = o.user_id ORDER BY o.created_at DESC";
$result = $conn->query($query);

$orders = [];
while ($row = $result->fetch_assoc()) {
    $orders[] = $row;
}

echo json_encode($orders);
?>
