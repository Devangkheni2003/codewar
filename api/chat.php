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
        // print_r($path);die();
        if (isset($path[4]) && is_numeric($path[4]) && isset($path[5]) && is_numeric($path[5])) {
            $sql = mysqli_query($conn, "select * from expert_chat where expert_id ='" . $path[4] . "' AND user_id = '" . $path[5]."'");
            // print_r($sql);die();
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['book_data'][] = array("id" => $row['id'], "message" => $row['message'], "expert_id" => $row['expert_id'], "user_id" => $row['user_id'], "message_type" => $row['message_type']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['book_data']);
                return;
            } else {
                echo json_encode(["result" => "please check the data"]);
                return;
            }
        } elseif (isset($path[4]) && is_numeric($path[4])) {
            $sql = mysqli_query($conn,"select expert_chat.*,login.picture,login.user_name as username from expert_chat left join login on login.id = expert_chat.user_id where expert_id = " . $path[4] . " group by expert_chat.user_id");
            // print_r($sql);
            // die();
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['book_data'][] = array("id" => $row['id'], "message" => $row['message'], "expert_id" => $row['expert_id'], "user_id" => $row['user_id'], "message_type" => $row['message_type'], "username" => $row['username'],"picture"=>$row['picture']);
                }
                // print_r($json_array['book_data']);die();
                echo json_encode($json_array['book_data']);
                return;
            } else {
                echo json_encode(["result" => "please check the data"]);
                return;
            }
        } else {
            $sql = mysqli_query($conn, "select book.*,language.name as language from book join language on language.id=book.language_id");
        }
        // echo "<pre>";print_r($path[4]);die();

        if (mysqli_num_rows($sql) > 0) {
            while ($row = mysqli_fetch_array($sql)) {
                $json_array['book_data'][] = array("id" => $row['id'], "name" => $row['name'], "author" => $row['author'], "price" => $row['price'], "language" => $row['language'], "image" => $row['image'], "is_active" => $row['is_active'], "description" => $row['description']);
                // print_r($row);die();
            }
            echo json_encode($json_array['book_data']); 
            return;
        } else {
            $json_array['book_data'][] = "blank";
            echo json_encode($json_array['book_data']);
            // echo json_encode(["result"=>"please check the data"]);
            return;
        }
        // }

        break;
    case "POST":

        $user_id =  $_POST['sender'];
        $expert_id =  $_POST['receiver'];
        $message =  $_POST['message'];
        $message_type =  $_POST['message_type'];

        // print_r($name);die();
        // print_r($_POST);
        // die();
        $sql = $insert_sql = mysqli_query($conn, "insert into expert_chat(user_id,expert_id,message,message_type) values ('$user_id','$expert_id','$message','$message_type')");
        // echo json_encode(["success"=>"Movie added successfully"]);
        // return;
        if ($sql) {
            if (isset($insert_sql)) {
                echo json_encode(["inserted" => "Chat added successfully"]);
            }
        } else {
            echo json_encode(["error" => "Please, check the data"]);
        }

        break;
    case "DELETE":
        $path = explode('/', $_SERVER['REQUEST_URI']);
        if (isset($path[4]) && is_numeric($path[4])) {
            $sql = mysqli_query($conn, "delete from upcoming where id =" . $path[4]);
            if (isset($sql)) {
                echo json_encode(["deleted" => "Movie Deleted successfully"]);
                return;
            }
        } else {
            echo json_encode(["error" => "Something wrong.Please, Try Again"]);
            return;
        }
        break;
}
