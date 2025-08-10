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
        // print_r($path);
        if (isset($path[4]) && is_numeric($path[4])) {
            $sql = mysqli_query($conn, "select * from language where id =" . $path[4]);
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['language_data']['single'] = array("id" => $row['id'], "name" => $row['name'], "is_active" => $row['is_active']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['language_data']);
                return;
            } else {
                // echo json_encode(["result"=>"please check the data"]);
                $json_array['language_data']['single'] = "blank";
                echo json_encode($json_array['language_data']);
                return;
            }
        } elseif (isset($path[4]) && $path[4] == 'front') {
            $sql = mysqli_query($conn, "select * from language where is_active = 1");
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['language_data'][] = array("id" => $row['id'], "name" => $row['name'], "is_active" => $row['is_active']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['language_data']);
                return;
            } else {
                $json_array['language_data'][] = "blank";
                echo json_encode($json_array['language_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        } else {
            $sql = mysqli_query($conn, "select * from language");
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['language_data'][] = array("id" => $row['id'], "name" => $row['name'], "is_active" => $row['is_active']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['language_data']);
                return;
            } else {
                $json_array['language_data'][] = "blank";
                echo json_encode($json_array['language_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        }
        break;
    case "POST":
        $languageData = json_decode(file_get_contents("php://input"));
        $name = isset($languageData->name) ? $languageData->name : '';
        $is_active = isset($languageData->is_active) ? $languageData->is_active : '';
        if (isset($languageData->id)) {
            $language_id =  $languageData->id;
        }
        $sql = '';
        // print_r($language_id.' '.$name);die();
        if (!empty($language_id)) {
            $sql = $update_sql = mysqli_query($conn, "update language set name='$name',is_active='$is_active' where id='$language_id' ");
        } else {
            $sql = $insert_sql = mysqli_query($conn, "insert into language(name,is_active) values ('$name','$is_active')");
        }
        if ($sql) {
            if (isset($update_sql)) {
                echo json_encode(["updated" => "Language Updated successfully"]);
            } elseif (isset($insert_sql)) {
                echo json_encode(["inserted" => "Language added successfully"]);
            }
        } else {
            echo json_encode(["error" => "Please, check the data"]);
        }
        break;
    case "DELETE":
        $path = explode('/', $_SERVER['REQUEST_URI']);
        if (isset($path[4]) && is_numeric($path[4])) {
            $sql = mysqli_query($conn, "delete from language where id =" . $path[4]);
            if (isset($sql)) {
                echo json_encode(["deleted" => "language Deleted successfully"]);
                return;
            }
        } else {
            echo json_encode(["error" => "Something wrong.Please, Try Again"]);
            return;
        }
        break;
}
