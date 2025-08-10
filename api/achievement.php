<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Access-Control-Allow-Origin:*');
header('Access-Control-Allow-Headers:*');
header('Access-Control-Allow-Methods:*');

$conn = mysqli_connect("localhost", "root", "", "codewar");
if ($conn === false) {
    die('ERROR: Could not Connect' . mysqli_connect_error());
} else {
    // echo "connect successfully";
}

$method = $_SERVER['REQUEST_METHOD'];
switch ($method) {
    case "GET":
        $path = explode('/', $_SERVER['REQUEST_URI']);
        if (isset($path[4]) && is_numeric($path[4]) && isset($path[5]) && !empty($path[5]) ) {
            // print_r($path);die();
            $sql = mysqli_query($conn, "select achievement.*,sum(achievement.score) as tot_score,language.name as lan_name,login.user_name as username from achievement 
            left join language on language.id = achievement.language_id 
            left join login on login.id = achievement.user_id 
            where achievement.user_id = " . $path[4] ." AND language.name = '" . $path[5]."' ");
            // print_r($sql);die();
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {   
                    $json_array['user_data'][] = array("id" => $row['id'], "user_id" => $row['user_id'] , "lan_name" => $row['lan_name'], "language_id" => $row['language_id'], "score" => $row['score'], "level" => $row['level'],"username" => $row['username']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['user_data']);
                return;
            } else {
                $json_array['user_data'][] = "blank";
                echo json_encode($json_array['user_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        }elseif(isset($path[5]) && is_numeric($path[5])){
            $sql = mysqli_query($conn, "select achievement.*,language.name as lan_name,login.user_name as username from achievement 
            left join language on language.id = achievement.language_id 
            left join login on login.id = achievement.user_id 
            where achievement.language_id = " . $path[5]." order by achievement.score DESC limit 3");
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {   
                    // print_r($row);die();
                    $json_array['user_data'][] = array("id" => $row['id'], "user_id" => $row['user_id'] , "lan_name" => $row['lan_name'], "language_id" => $row['language_id'], "score" => $row['score'], "level" => $row['level'],"username" => $row['username']);
                }
                echo json_encode($json_array['user_data']);
                return;
            } else {
                $json_array['user_data'][] = "blank";
                echo json_encode($json_array['user_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        }else{
            $sql = mysqli_query($conn, "select achievement.*,language.name as lan_name,login.user_name as username from achievement 
            left join language on language.id = achievement.language_id 
            left join login on login.id = achievement.user_id 
            where achievement.user_id = " . $path[4]);
            
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {   
                    $json_array['user_data'][] = array("id" => $row['id'], "user_id" => $row['user_id'] , "lan_name" => $row['lan_name'], "language_id" => $row['language_id'], "score" => $row['score'], "level" => $row['level'],"username" => $row['username']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['user_data']);
                return;
            } else {
                $json_array['user_data'][] = "blank";
                echo json_encode($json_array['user_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        }
        break;
    case "POST":
        break;
}
