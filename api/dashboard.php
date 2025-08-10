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
        $questions_count = mysqli_fetch_array(mysqli_query($conn, "select count(*) as questions from quize_question where is_active=1"))['questions'];
        $languages_count =  mysqli_fetch_array(mysqli_query($conn, "select count(*) as languages from language where is_active=1"))['languages'];
        $expert_count =  mysqli_fetch_array(mysqli_query($conn, "select count(*) as expert from login where is_active=1 AND userType=1"))['expert'];
        $user_count =  mysqli_fetch_array(mysqli_query($conn, "select count(*) as user from login where is_active=1 AND userType=2"))['user'];
        $book_count =  mysqli_fetch_array(mysqli_query($conn, "select count(*) as book from book where is_active=1"))['book'];
        $question_count =  mysqli_fetch_array(mysqli_query($conn, "select count(*) as question_count from quize_question where is_active=1"))['question_count'];
        $quiz =  mysqli_fetch_array(mysqli_query($conn, "select count(*) as quiz from language where is_active=1"))['quiz'];

        // $sql = mysqli_query($conn, "select count(*) as tot_language from  language where is_active=1");

        $json_array['count_data'] = array("questions_count" => $questions_count, "languages_count" => $languages_count,"expert_count"=>$expert_count,"user_count"=>$user_count,"book_count"=>$book_count,"question_count"=>$question_count,"quiz_count"=>$quiz);
        // print_r($row);die();
        echo json_encode($json_array['count_data']);
        return;
        break;

    case "POST":
        if (isset($_FILES['image'])) {
            $image = time() . $_FILES['image']['name'];
            $image_temp = $_FILES['image']['tmp_name'];
            $destination = $_SERVER['DOCUMENT_ROOT'] . '/codewar/public/expert_img/' . $image;
        } elseif (isset($_POST['image'])) {
            $image = $_POST['image'];
        }
        // print_r($_FILES);die();
        $user_name =  $_POST['user_name'];
        $last_name =  $_POST['last_name'];
        $phone =  $_POST['phone'];
        $email =  $_POST['email'];
        $gender =  $_POST['gender'];
        $address =  $_POST['address'];
        // $is_active =  $_POST['is_active'];
        $birthday =  $_POST['birthday'];

        if (isset($_POST['id'])) {
            $id =  $_POST['id'];
        }
        // print_r($id);die();
        $sql = '';
        // print_r($_FILES);die();
        if (!empty($id)) {
            $sql = mysqli_query($conn, "update login set user_name='$user_name',email='$email',phone='$phone',address='$address',last_name='$last_name',picture='$image',gender='$gender',birthday='$birthday' where id='$id' ");
            // $sql = $update_sql = mysqli_query($conn, "update book set name='$name',author='$author',price='$price',language_id='$language_id',image='$image',is_active='$is_active',description='$description' where id='$book_id' ");
        }
        // echo json_encode(["success"=>"Movie added successfully"]);
        // return;
        if ($sql) {
            if(isset($destination)){
                move_uploaded_file($image_temp,$destination);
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
}
