<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Access-Control-Allow-Origin:*');
header('Access-Control-Allow-Headers:*');
header('Access-Control-Allow-Methods:*');

// require 'vendor/autoload.php';

// use PHPMailer\PHPMailer\PHPMailer;
// use PHPMailer\PHPMailer\Exception;

// $mail = new PHPMailer(true);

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
        if (isset($path[4]) && is_numeric($path[4])) {
            $sql = mysqli_query($conn, "select * from login where id =" . $path[4]);
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['login_data']['single'] = array("id" => $row['id'], "name" => $row['name'], "is_active" => $row['is_active']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['login_data']);
                return;
            } else {
                // echo json_encode(["result"=>"please check the data"]);
                $json_array['login_data']['single'] = "blank";
                echo json_encode($json_array['login_data']);
                return;
            }
        }elseif(isset($path[4]) && $path[4] == 'admin'){
            $sql = mysqli_query($conn,"select * from login where usertype=1");
            // print_r($sql);die();
            if(mysqli_num_rows($sql) > 0){
                while($row = mysqli_fetch_array($sql)){
                    $json_array['tutorial_data'][]=array("id" => $row['id'], "user_name" => $row['user_name'], "last_name" => $row['last_name'], "email" => $row['email'], "usertype" => $row['usertype'], "phone" => $row['phone'], "address" => $row['address'], "gender" => $row['gender'], "birthday" => $row['birthday'], "is_approve" => $row['is_approve'], "is_active" => $row['is_active'], "image" => $row['picture'],"speciality"=>$row['speciality']);
                }
                echo json_encode($json_array['tutorial_data']);
                return;
            }else{
                $json_array['tutorial_data'][]="blank";
                echo json_encode($json_array['tutorial_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        } elseif(isset($path[4]) && $path[4] != null){
            $sql = mysqli_query($conn,"select * from login where speciality = '" . $path[4]."' AND is_active=1");
            // print_r($sql);die();
            if(mysqli_num_rows($sql) > 0){
                while($row = mysqli_fetch_array($sql)){
                    $json_array['tutorial_data'][]=array("id"=>$row['id'],"last_name"=>$row['last_name'],"user_name"=>$row['user_name'],"email"=>$row['email'],"picture"=>$row['picture'],"speciality"=>$row['speciality'],"address"=>$row['address']);
                }
                echo json_encode($json_array['tutorial_data']);
                return;
            }else{
                $json_array['tutorial_data'][]="blank";
                echo json_encode($json_array['tutorial_data']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        } else {
            $sql = mysqli_query($conn, "select * from login where usertype=1");
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $json_array['result'][] = array("id" => $row['id'], "user_name" => $row['user_name'], "last_name" => $row['last_name'], "email" => $row['email'], "usertype" => $row['usertype'], "phone" => $row['phone'], "address" => $row['address'], "gender" => $row['gender'], "birthday" => $row['birthday'], "is_approve" => $row['is_approve'], "is_active" => $row['is_active']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['result']);
                return;
            } else {
                $json_array['error'][] = "blank";
                echo json_encode($json_array['error']);
                // echo json_encode(["result"=>"please check the data"]);
                return;
            }
        }
        break;

    case "POST":

        if(isset($_FILES['image'])){
            $image = time().$_FILES['image']['name'];
            $image_temp = $_FILES['image']['tmp_name'];
            $destination = $_SERVER['DOCUMENT_ROOT'].'/codewar/public/expert_img/'.$image;
        }elseif(isset($_POST['image'])){
            $image = $_POST['image'];
        }

        $logindata = json_decode(file_get_contents("php://input"));
        $id = isset($_POST['id']) ? $_POST['id'] : '';
        $user_name = isset($_POST['user_name']) ? $_POST['user_name'] : '';
        $email = isset($_POST['email']) ? $_POST['email'] : '';
        $phone = isset($_POST['phone']) ? $_POST['phone'] : '';
        $address = isset($_POST['address']) ? $_POST['address'] : '';
        $last_name = isset($_POST['last_name']) ? $_POST['last_name'] : '';
        $gender = isset($_POST['gender']) ? $_POST['gender'] : '';
        $birthday = isset($_POST['birthday']) ? $_POST['birthday'] : '';
        $speciality = isset($_POST['speciality']) ? $_POST['speciality'] : '';

        if (isset($email)) {
            $check = mysqli_fetch_array(mysqli_query($conn, "select email from login where email='$email' "));
            // print_r($check);die();
            if (isset($check['email'])) {
                $json_array['error'] = "This '$email' is already exist";
                echo json_encode($json_array);
                return;
            } else {
                // echo "<pre>";print_r($logindata);die();
                $sql = mysqli_query($conn, "INSERT INTO `login`(`user_name`, `last_name`, `email`, `usertype`, `phone`, `birthday`, `gender`, `address`,`speciality`,`picture`) VALUES ('$user_name','$last_name','$email','1','$phone','$birthday','$gender','$address','$speciality','$image') ");
                if ($sql) {
                    $json_array['result'] = "Your registration has been successfully completed! Now, please await approval from the administrator. Once approved, you will receive your password and be able to log in.";
                    echo json_encode($json_array);

                    // $sql = mysqli_query($conn, "select * from login where email='$email' ");
                    // // print_r($sql);die();

                    // if (mysqli_num_rows($sql) > 0) {
                    //     $row = mysqli_fetch_array($sql);
                    //     $json_array['result'] = array("id" => $row['id'], "user_name" => $row['user_name'], "last_name" => $row['last_name'], "email" => $row['email'], "usertype" => $row['usertype'], "phone" => $row['phone'], "address" => $row['address'], "gender" => $row['gender'], "birthday" => $row['birthday']);
                    //     echo json_encode($json_array);
                    //     return;
                    // } else {
                    //     $json_array['error'] = "Please, check the data";
                    //     echo json_encode($json_array);
                    //     return;
                    // }

                    return;
                } else {
                    $json_array['error'] = "Please, check the data";
                    echo json_encode($json_array);
                    return;
                }
            }
        }
        // print_r($logindata);die();
        // if (isset($old_password)) {
        //     $sql = mysqli_query($conn, "update login set password='$new_password' where id='$id' ");
        // } else {
        //     $sql = mysqli_query($conn, "update login set user_name='$user_name',email='$email',phone='$phone',address='$address',last_name='$last_name',gender='$gender',birthday='$birthday' where id='$id' ");
        // }

        // if ($sql) {
        //     $json_array['result'] = "Data is updated successfully";
        //     echo json_encode($json_array);
        //     return;
        // } else {
        //     $json_array['error'] = "Please, check the data";
        //     echo json_encode($json_array);
        //     return;
        // }
        break;

    case "PUT":

        $path = explode('/', $_SERVER['REQUEST_URI']);
        // print_r($path);die();
        if (isset($path[4]) && is_numeric($path[4])) {
            // $sql = mysqli_query($conn,"DELETE FROM tbl_users where id =".$path[3]);
            $random_number = rand(10000000, 99999999);
            $sql = mysqli_query($conn,"update login set is_approve=1,password='".$random_number."' where id=" . $path[4]);
            // echo "<pre>";print_r($sql);die();   
            if ($sql === TRUE) {
                    // print_r($sql);die();

                $check = mysqli_fetch_array(mysqli_query($conn, "select email from login where id=".$path[4]));

                // try {
                //     //Server settings
                //     $mail->isSMTP(); // Set mailer to use SMTP
                //     $mail->Host = 'smtp.gmail.com'; // Specify main and backup SMTP servers
                //     $mail->SMTPAuth = true; // Enable SMTP authentication
                //     $mail->Username = 'vineshkokane@gmail.com'; // SMTP username
                //     $mail->Password = 'Vinesh143'; // SMTP password
                //     $mail->SMTPSecure = 'tls'; // Enable TLS encryption, `ssl` also accepted
                //     $mail->Port = 587; // TCP port to connect to
                //     //Recipients
                //     $mail->setFrom('vineshkokane@gmail.com', 'Codewar');
                //     $mail->addAddress('devangkheni2@gmail.com'); // Add a recipient

                //     //Content
                //     $mail->isHTML(true); // Set email format to HTML
                //     $mail->Subject = 'Test Email';
                //     $mail->Body = 'This is a test email from PHPMailer';
                //     echo "<pre>";print_r($mail->send());die();
                //     $mail->send();
                //     echo 'Message has been sent';
                // } catch (Exception $e) {
                //     echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
                // }

                // $random_number = rand(10000000, 99999999);
                echo json_encode(["email" => $check['email'],"pwd" => $random_number ]);
                // echo "<pre>";print_r(json_encode(["email" => $check['email']]));die();
                return;
            } else {
                echo json_encode(["error" => "please Try Again..."]);
                return;
            }
        }

        // $logindata = json_decode(file_get_contents("php://input"));
        // $id = isset($logindata->id) ? $logindata->id : '';
        // $user_name = isset($logindata->user_name) ? $logindata->user_name : '';
        // $email = isset($logindata->email) ? $logindata->email : '';
        // $phone = isset($logindata->phone) ? $logindata->phone : '';
        // $address = isset($logindata->address) ? $logindata->address : '';
        // $last_name = isset($logindata->last_name) ? $logindata->last_name : '';
        // $gender = isset($logindata->gender) ? $logindata->gender : '';
        // $birthday = isset($logindata->birthday) ? $logindata->birthday : '';

        // if (isset($logindata->old_password)) {
        //     $check = mysqli_fetch_array(mysqli_query($conn, "select password from login where id='$id' "));
        //     // print_r($check);die();
        //     if ($check['password'] == $logindata->old_password) {
        //         $old_password = isset($logindata->old_password) ? $logindata->old_password : '';
        //         $new_password = isset($logindata->new_password) ? $logindata->new_password : '';
        //     } else {
        //         $json_array['error'] = "Your password is incorrect";
        //         echo json_encode($json_array);
        //         return;
        //     }
        // }
        // // print_r($logindata);die();
        // if (isset($old_password)) {
        //     $sql = mysqli_query($conn, "update login set password='$new_password' where id='$id' ");
        // } else {
        //     $sql = mysqli_query($conn, "update login set user_name='$user_name',email='$email',phone='$phone',address='$address',last_name='$last_name',gender='$gender',birthday='$birthday' where id='$id' ");
        // }

        // if ($sql) {
        //     $json_array['result'] = "Data is updated successfully";
        //     echo json_encode($json_array);
        //     return;
        // } else {
        //     $json_array['error'] = "Please, check the data";
        //     echo json_encode($json_array);
        //     return;
        // }
        break;
}
