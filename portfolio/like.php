<?php
// like.php - GET: tell the count, POST: add 1 to the count
header('Content-Type: application/json');
 
$file  = 'data/likes.json';
$likes = json_decode(file_get_contents($file), true);
$id    = (int) ($_POST['id'] ?? $_GET['id'] ?? 0);
 
if (!isset($likes[$id])) {
    $likes[$id] = 0;
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $likes[$id]++;
    file_put_contents($file, json_encode($likes));
}
echo json_encode(['id' => $id, 'likes' => $likes[$id]]);
