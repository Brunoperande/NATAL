<?php
header('Cache-Control: no-store');
$f = fopen(__DIR__ . '/visitas.txt', 'c+');
flock($f, LOCK_EX);
$total = (int) stream_get_contents($f) + 1;
rewind($f);
ftruncate($f, 0);
fwrite($f, $total);
flock($f, LOCK_UN);
fclose($f);
echo $total;
