 <?php
 mysqli_report(MYSQLI_REPORT_OFF);
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $u_name = $_POST['ad'];
    $u_surname = $_POST['soyad'];
    $u_date = $_POST['tarix'];
    $u_mood = $_POST['mood'];
    $u_desc = $_POST['sebeb'];

    $sql = "INSERT INTO users_moods (name, surname, entry_date, mood, description) 
            VALUES ('$u_name', '$u_surname', '$u_date', '$u_mood', '$u_desc')";

    $result = $conn->query($sql);
    if ($result === TRUE) {
        echo "Məlumat bazaya uğurla yazıldı!";
    } else {

        echo "Xəta: " . $conn->error;
    }
}
$conn->close();
?>