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
        // print_r($_SERVER['REQUEST_URI']);die();
        if (isset($path[4]) && is_numeric($path[4])) {
            $sql = mysqli_query($conn, "select quize_question.*,GROUP_CONCAT(quize_answer.options) as options,GROUP_CONCAT(quize_answer.is_correct) as is_correct from quize_answer left join quize_question on quize_answer.question_id = quize_question.id where quize_answer.question_id =" . $path[4]);
            // $sql = mysqli_query($conn, "select quize_answer.options from quize_answer ");
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    // print_r($row);die();
                    $json_array['book_data'] = array("id" => $row['id'], "question" => $row['question'], "ans_id" => $row['ans_id'], "options" => $row['options'], "language_id" => $row['language_id'],"is_correct"=> $row['is_correct'],"type"=> $row['type'], "is_active" => $row['is_active']);
                    // print_r($row);die();
                }
                echo json_encode($json_array['book_data']);
                return;
            } else {
                echo json_encode(["result" => "please check the data"]);
                return;
            }
        } else {
            $sql = mysqli_query($conn, "select quize_question.*,language.name as language,quize_answer.options as answer from quize_question
                                        left join language on language.id=quize_question.language_id
                                        left join quize_answer on quize_answer.question_id = quize_question.id AND is_correct = 1 ");
        }
        

        if (mysqli_num_rows($sql) > 0) {
            while ($row = mysqli_fetch_array($sql)) {
                // echo "<pre>";print_r($row['answer']);
                // echo "<pre>";print_r(trim($row['answer']));die();
                $json_array['book_data'][] = array("id" => $row['id'], "question" => $row['question'], "answer" => $row['answer'],"language" => $row['language'], "type"=> $row['type'],"is_active" => $row['is_active']);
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
        // if(isset($_FILES['image'])){
        //     $image = time().$_FILES['image']['name'];
        //     $image_temp = $_FILES['image']['tmp_name'];
        //     $destination = $_SERVER['DOCUMENT_ROOT'].'/codewar/public/book_img/'.$image;
        // }elseif(isset($_POST['image'])){
        //     $image = $_POST['image'];
        // }
        // print_r($_FILES);die();
        $question =  $_POST['question'];
        $language_id =  $_POST['language_id'];
        $type =  $_POST['type'];
        $ans =  $_POST['ans'];
        $options[1] =  addslashes($_POST['option1']);
        $options[2] =  addslashes($_POST['option2']);
        $options[3] =  addslashes($_POST['option3']);
        $options[4] =  addslashes($_POST['option4']);
        $is_active =  $_POST['is_active'];

        if (isset($_POST['id'])) {
            $question_id =  $_POST['id'];
        }
        $i = 1;
        // print_r($_POST);
        // die();
        $sql = '';
        // print_r($question_id);die();
        if (!empty($question_id)) {
            $sql = $update_sql = mysqli_query($conn, "update quize_question set question='$question',language_id='$language_id',is_active='$is_active',type='$type' where id='$question_id' ");
            // for ($i = 1; $i <= count($options); $i++) {
            //     $sql = $update_sql = mysqli_query($conn, "update quize_answer set question_" . $i . "='$option',author='$author',price='$price',language_id='$language_id',image='$image',is_active='$is_active' where id='$question_id' ");
            // }
            $delete_ans = mysqli_query($conn, "delete from quize_answer where question_id = " . $question_id);
            if (isset($delete_ans)) {
                // $question_id = mysqli_insert_id($conn);
                if (!empty($question_id)) {
                    for ($i = 1; $i <= count($options); $i++) {
                        $is_correct = 0;
                        if ($i == $ans) {
                            $is_correct = 1;
                        }
                        $answer_sql = "insert into quize_answer(question_id,options,is_correct) values ('$question_id','$options[$i]','$is_correct')";
                        if (mysqli_query($conn, $answer_sql)) {
                            $answer_id = mysqli_insert_id($conn);
                            // print_r($answer_id);
                            // die();
                            if ($i == $ans) {
                                $sql = $update_sql = mysqli_query($conn, "update quize_question set ans_id='$answer_id'  where id='$question_id ' ");
                            }
                        }
                    }
                }
            }
            // $sql = $update_sql = mysqli_query($conn, "update quize_question set name='$name',author='$author',price='$price',language_id='$language_id',image='$image',is_active='$is_active' where id='$question_id' ");
        } else {
            $question_sql = "insert into quize_question(question,language_id,type,is_active) values ('$question','$language_id','$type','$is_active')";
            if (mysqli_query($conn, $question_sql)) {
                $question_id = mysqli_insert_id($conn);
                if (!empty($question_id)) {
                    for ($i = 1; $i <= count($options); $i++) {
                        $is_correct = 0;
                        if ($i == $ans) {
                            $is_correct = 1;
                        }
                        $answer_sql = "insert into quize_answer(question_id,options,is_correct) values ('$question_id','$options[$i]','$is_correct')";
                        if (mysqli_query($conn, $answer_sql)) {
                            $answer_id = mysqli_insert_id($conn);
                            // print_r($answer_id);
                            // die();
                            if ($i == $ans) {
                                $sql = $insert_sql = mysqli_query($conn, "update quize_question set ans_id='$answer_id'  where id='$question_id ' ");
                            }
                        }
                    }
                }
            }
        }

        if ($sql) {
            if (isset($update_sql)) {
                echo json_encode(["updated" => "Question Updated successfully"]);
            } elseif (isset($insert_sql)) {
                echo json_encode(["inserted" => "Question added successfully"]);
            }
        } else {
            echo json_encode(["error" => "Please, check the data"]);
        }

        break;
    case "DELETE":
        $path = explode('/', $_SERVER['REQUEST_URI']);
        if (isset($path[4]) && is_numeric($path[4])) {
            // print_r($path[4]);die();
            $sql = mysqli_query($conn, "delete from quize_question where id =" . $path[4]);
            $sql2 = mysqli_query($conn, "delete from quize_answer where question_id =" . $path[4]);
            if (isset($sql) && isset($sql2)) {
                echo json_encode(["deleted" => "Question Deleted successfully"]);
                return;
            }
        } else {
            echo json_encode(["error" => "Something wrong.Please, Try Again"]);
            return;
        }
        break;
}
