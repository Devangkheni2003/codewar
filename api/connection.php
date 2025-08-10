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

        // $movie_data = mysqli_fetch_array(mysqli_query($conn,"select count(*) as movies from movie where type=1"))['movies']; 
        // $tv_data =  mysqli_fetch_array(mysqli_query($conn,"select count(*) as tv from movie where type=2"))['tv']; 
        // $cartoon_data =  mysqli_fetch_array(mysqli_query($conn,"select count(*) as cartoons from movie where type=3"))['cartoons']; 
        // $slider_data =  mysqli_fetch_array(mysqli_query($conn,"select count(*) as slider from slider"))['slider']; 

        // // echo "<pre>";print_r($movie_data);die();                
        // $json_array['count_data']=array("movie_data"=>$movie_data,"tv_data"=>$tv_data,"cartoon_data"=>$cartoon_data,"slider_data"=>$slider_data);
        //         // print_r($row);die();
        // echo json_encode($json_array['count_data']);
        // return;            
        break;

    case "POST":
        $logindata = json_decode(file_get_contents("php://input"));
        $pwd = isset($logindata->pwd) ? $logindata->pwd : '';
        $email = isset($logindata->email) ? $logindata->email : '';
        if (!empty($logindata->userID)) {
            $id = $logindata->userID;
        }

        // print_r($logindata);die();
        if (!empty($id)) {
            $sql = mysqli_query($conn, "select * from login where id='$id'");
        } else {
            $sql = mysqli_query($conn, "select * from login where email='$email' AND password='$pwd' ");
        }
        // print_r($sql);die();
        if (mysqli_num_rows($sql) > 0) {
            $row = mysqli_fetch_array($sql);
            $json_array['result'] = array("id" => $row['id'], "user_name" => $row['user_name'], "last_name" => $row['last_name'], "email" => $row['email'], "usertype" => $row['usertype'], "phone" => $row['phone'], "address" => $row['address'], "gender" => $row['gender'], "birthday" => $row['birthday'], "picture" => $row['picture']);
            echo json_encode($json_array);
            // "birthday"=>date("d-m-Y",strtotime($row['birthday'])),
            return;
        } else {
            $json_array['error'] = "Please, check the data";
            echo json_encode($json_array);
            return;
        }
        break;

    case "PUT":
        $logindata = json_decode(file_get_contents("php://input"), true);
        $id = isset($logindata->id) ? $logindata->id : '';
        $user_name = isset($logindata->user_name) ? $logindata->user_name : '';
        $email = isset($logindata->email) ? $logindata->email : '';
        $phone = isset($logindata->phone) ? $logindata->phone : '';
        $address = isset($logindata->address) ? $logindata->address : '';
        $last_name = isset($logindata->last_name) ? $logindata->last_name : '';
        $gender = isset($logindata->gender) ? $logindata->gender : '';
        $birthday = isset($logindata->birthday) ? $logindata->birthday : '';
        // echo "<pre>";print_r($_POST);die();
      

        if (isset($logindata->old_password)) {
            $check = mysqli_fetch_array(mysqli_query($conn, "select password from login where id='$id' "));
            // print_r($check);die();
            if ($check['password'] == $logindata->old_password) {
                $old_password = isset($logindata->old_password) ? $logindata->old_password : '';
                $new_password = isset($logindata->new_password) ? $logindata->new_password : '';
            } else {
                $json_array['error'] = "Your password is incorrect";
                echo json_encode($json_array);
                return;
            }
        }
        // print_r($logindata);die();
        if (isset($old_password)) {
            $sql = mysqli_query($conn, "update login set password='$new_password' where id='$id' ");
        } else {
            $sql = mysqli_query($conn, "update login set user_name='$user_name',email='$email',phone='$phone',address='$address',last_name='$last_name',picture='$picture',gender='$gender',birthday='$birthday' where id='$id' ");
        }

        if ($sql) {
            if(isset($destination)){
                move_uploaded_file($picture_temp,$destination);
            }
            $json_array['result'] = "Data is updated successfully";
            echo json_encode($json_array);
            return;
        } else {
            $json_array['error'] = "Please, check the data";
            echo json_encode($json_array);
            return;
        }
        break;

    case "DELETE":
        $path = explode('/', $_SERVER['REQUEST_URI']);
        // print_r($path);die();
        if (isset($path[3]) && is_numeric($path[3])) {
            // $sql = mysqli_query($conn,"DELETE FROM tbl_users where id =".$path[3]);
            $sql = mysqli_query($conn, "update tbl_users set is_delete=1 where id=" . $path[3]);
            // echo $sql;die();
            if ($sql === TRUE) {
                echo json_encode(["success" => "The record is Deleted successfully."]);
                return;
            } else {
                echo json_encode(["success" => "please Try Again..."]);
                return;
            }
        }
}
