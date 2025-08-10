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
        if (isset($path[4]) && is_numeric($path[4])) {
            $sql = mysqli_query($conn, "select * from tutorial where id =" . $path[4]);
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['language_data'] = array("id" => $row['id'], "name" => $row['name'], "language_id" => $row['language_id'], "description" => $row['description'], "is_active" => $row['is_active']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['language_data']);
                return;
            } else {
                // echo json_encode(["result"=>"please check the data"]);
                // $json_array['language_data']="blank";
                // echo json_encode($json_array['language_data']);
                // return;
                echo json_encode(["result" => "please check the data"]);
                return;
            }
        } elseif (isset($path[5]) && is_numeric($path[5])) {
            $sql = mysqli_query($conn, "select tutorial.*,language.name as lan_name from tutorial left join language on tutorial.language_id=language.id where tutorial.id = '" . $path[5] . "'");
            // print_r($sql);die();
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['tutorial_data'][] = array("id" => $row['id'], "lan_name" => $row['lan_name'], "name" => $row['name'], "description" => $row['description'], "is_active" => $row['is_active']);
                }
                echo json_encode($json_array['tutorial_data']);
                return;
            } else {
                $json_array['tutorial_data'][] = "blank";
                echo json_encode($json_array['tutorial_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        } elseif (isset($path[4]) && $path[4] != null) {
            $sql = mysqli_query($conn, "select tutorial.*,language.name as lan_name from tutorial left join language on tutorial.language_id=language.id where language.name = '" . $path[4] . "'");
            // print_r($sql);die();
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['tutorial_data'][] = array("id" => $row['id'], "lan_name" => $row['lan_name'], "name" => $row['name'], "description" => $row['description'], "is_active" => $row['is_active']);
                }
                echo json_encode($json_array['tutorial_data']);
                return;
            } else {
                $json_array['tutorial_data'][] = "blank";
                echo json_encode($json_array['tutorial_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        } else {
            $sql = mysqli_query($conn, "select tutorial.*,language.name as lan_name from tutorial left join language on tutorial.language_id=language.id");
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['tutorial_data'][] = array("id" => $row['id'], "lan_name" => $row['lan_name'], "name" => $row['name'], "is_active" => $row['is_active']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['tutorial_data']);
                return;
            } else {
                $json_array['tutorial_data'][] = "blank";
                echo json_encode($json_array['tutorial_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        }
        break;
    case "POST":
        // $tutorialData = json_decode(file_get_contents("php://input"));
        // $language_id = isset($tutorialData->language_id) ? $tutorialData->language_id:'';
        // $name = isset($tutorialData->name) ? $tutorialData->name:'';
        $name =  $_POST['name'];
        $language_id =  $_POST['language_id'];
        $is_active =  $_POST['is_active'];
        $description = $_POST['description'];
        $description = addslashes($description);
        if (isset($_POST['id'])) {
            $tutorial_id =  $_POST['id'];
        }
        // if(isset($tutorialData->id)){
        //     $tutorial_id =  $tutorialData->id;
        // }
        $sql = '';
        // print_r($tutorialData);
        // print_r($tutorial_id);die();
        if (!empty($tutorial_id)) {
            $sql = $update_sql = mysqli_query($conn, "update tutorial set language_id='$language_id',name='$name',description='$description' where id='$tutorial_id' ");
        } else {
            $sql = $insert_sql = mysqli_query($conn, "insert into tutorial(language_id,name,description) values ('$language_id','$name','$description')");
            // print_r($insert_sql);die();
        }
        if ($sql) {
            if (isset($update_sql)) {
                echo json_encode(["updated" => "Tutorial Updated successfully"]);
            } elseif (isset($insert_sql)) {
                echo json_encode(["inserted" => "Tutorial added successfully"]);
            }
        } else {
            echo json_encode(["error" => "Please, check the data"]);
        }
        break;

    case "DELETE":
        $path = explode('/', $_SERVER['REQUEST_URI']);
        if (isset($path[4]) && is_numeric($path[4])) {
            $sql = mysqli_query($conn, "delete from tutorial where id =" . $path[4]);
            // $sql2 = mysqli_query($conn, "delete from quize_answer where question_id =" . $path[4]);
            if (isset($sql)) {
                echo json_encode(["deleted" => "Tutorial Deleted successfully"]);
                return;
            }
        } else {
            echo json_encode(["error" => "Something wrong.Please, Try Again"]);
            return;
        }
        break;
}
