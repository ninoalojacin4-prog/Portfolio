<?php
// get_messages.php - sends the messages (newest first) as JSON
header('Content-Type: application/json');
 
$messages = json_decode(file_get_contents('data/messages.json'), true);
$public = [];
foreach ($messages as $m) {                  // do NOT send the email addresses
    $public[] = ['name' => $m['name'], 'message' => $m['message'], 'time' => $m['time']];
}
echo json_encode(array_reverse($public));
