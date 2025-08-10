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
            $sql = mysqli_query($conn, "select * from login where usertype=2 AND id =" . $path[4]);
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['user_data'] = array("id" => $row['id'], "name" => $row['last_name'] . ' ' . $row['user_name'], "email" => $row['email'], "phone" => $row['phone'], "birthday" => $row['birthday'], "gender" => $row['gender'], "address" => $row['address']);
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
        } else {
            $sql = mysqli_query($conn, "select * from login where usertype=2");
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['user_data'][] = array("id" => $row['id'], "name" => $row['last_name'] . ' ' . $row['user_name'], "email" => $row['email'], "phone" => $row['phone'], "birthday" => $row['birthday'], "gender" => $row['gender'], "address" => $row['address']);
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
        $logindata = json_decode(file_get_contents("php://input"));
        $username = isset($logindata->username) ? $logindata->username : '';
        $phone = isset($logindata->phone) ? $logindata->phone : '';
        $email = isset($logindata->email) ? $logindata->email : '';
        $pwd =  isset($logindata->pwd) ? $logindata->pwd : '';
        $id =  isset($logindata->id) ? $logindata->id : '';

        // echo "<pre>";print_r($id);die();
        if (!empty($id)) {
            $update_sql = mysqli_query($conn, "update login set user_name='$username',phone='$phone',email='$email' where id='$id' ");
            $sql = mysqli_query($conn, "select * from login where usertype=2 AND id =" . $id);
            while ($row = mysqli_fetch_array($sql)) {
                $json_array['user_data'] = array("id" => $row['id'], "user_name" => $row['user_name'] , "email" => $row['email'], "phone" => $row['phone'], "birthday" => $row['birthday'], "gender" => $row['gender'], "address" => $row['address']);
            }
        } else {
            $sql = mysqli_query($conn, "insert into login(user_name,phone,password,email,usertype) values ('$username','$phone','$pwd','$email','2')");
        }

        if ($sql) {
            echo json_encode(["inserted" => "User added successfully","result" => $json_array['user_data']]);
        } else {
            echo json_encode(["error" => "Please, check the data"]);
        }

        break;
    case "DELETE":

        break;
}
