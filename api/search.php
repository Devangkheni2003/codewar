<?php
    error_reporting(E_ALL);
    ini_set('display_errors',1);
    header('Access-Control-Allow-Origin:*');
    header('Access-Control-Allow-Headers:*');
    header('Access-Control-Allow-Methods:*');

    $conn=mysqli_connect("localhost","root","","codewar");
    if($conn===false){
        die('ERROR: Could not Connect'.mysqli_connect_error());
    }else{
        // echo "connect successfully";
    }

    $method=$_SERVER['REQUEST_METHOD'];
    switch($method)
    {
        case "POST":
            $path = explode('/',$_SERVER['REQUEST_URI']);
            // print_r($_SERVER['REQUEST_URI']);die();
            $question =  $_POST['question'];
            if(isset($question)){
                // $sql = mysqli_query($conn,"select * from question where name like '%".$path[4]."%' AND is_active=1"); 
                $sql = mysqli_query($conn, "select quize_question.*,language.name as language,quize_answer.options as answer 
                from quize_question
                left join language on language.id=quize_question.language_id
                left join quize_answer on quize_answer.question_id = quize_question.id AND is_correct = 1 where quize_question.question like '%".$question."%' AND quize_question.is_active=1");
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
            break;
        case "DELETE":
            break;
    }
