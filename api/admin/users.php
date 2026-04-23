<?php
include '../config.php';

$user = authenticate();
requireAdmin($user);

$query = "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC";
$result = $conn->query($query);

$users = [];
while ($row = $result->fetch_assoc()) {
    $users[] = $row;
}

echo json_encode($users);
?>
