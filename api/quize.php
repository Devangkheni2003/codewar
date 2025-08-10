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
        if (isset($path[4]) && is_numeric($path[4]) && isset($path[5]) && !empty($path[5])) {
            $sql = mysqli_query($conn, "select achievement.level from achievement left join language on language.id = achievement.language_id where achievement.user_id = '" . $path[4] . "' and language.name = '" . $path[5] . "' limit 1");
            if (mysqli_num_rows($sql) > 0) {
                $level =  mysqli_fetch_array($sql);
                echo json_encode($level['level']);
                return;
            }else{
                echo json_encode('blank');
                return;
            }
        } elseif (isset($path[4]) && !empty($path[4]) && isset($path[5]) && !empty($path[5])) {
            // $sql = mysqli_query($conn, "select quize_question.*,language.name as lang_name from quize_question left join language on language.id = quize_question.language_id where language.name = '" . $path[4] . "' limit 1");
            // if (mysqli_num_rows($sql) > 0) {
            //     while ($row = mysqli_fetch_array($sql)) {

            //         $json_array['question'] = array("id" => $row['id'], "question" => $row['question'], "language_id" => $row['language_id'], "lang_name" => $row['lang_name'], "is_active" => $row['is_active']);

            //         $option_sql =  mysqli_query($conn, "select quize_answer.* from quize_answer left join quize_question on quize_question.id = quize_answer.question_id where quize_answer.question_id = " . $row['id']) ;  
            //         if (mysqli_num_rows($option_sql) > 0) {
            //             while ($option_row = mysqli_fetch_array($option_sql)) {
            //             // print_r($option_row);die();
            //                 $json_array['options'][] = array("id" => $option_row['id'], "options" => $option_row['options'], "is_correct" => $option_row['is_correct']);
            //             }
            //             // print_r($json_array['options']);die();
            //         }                  
            //     }

            //     echo json_encode(["question" => $json_array['question'], "options" => $json_array['options']]);
            //     return;

            // $sql = mysqli_query($conn, "select quize_question.*,GROUP_CONCAT(quize_answer.options) as options,GROUP_CONCAT(quize_answer.is_correct) as is_correct from quize_answer 
            // left join quize_question on quize_answer.question_id = quize_question.id 
            // left join language on language.id = quize_question.language_id 
            // where quize_answer.question_id = quize_question.id and quize_question.is_active = 1 and language.name = '" . $path[4] . "'");
            $sql = mysqli_query($conn, "SELECT 
            quize_question.*, 
            GROUP_CONCAT(quize_answer.options) AS options,
            GROUP_CONCAT(quize_answer.is_correct) AS is_correct 
        FROM 
            quize_answer 
        LEFT JOIN 
            quize_question ON quize_answer.question_id = quize_question.id 
        LEFT JOIN 
            language ON language.id = quize_question.language_id 
        WHERE 
            quize_question.is_active = 1 
            AND language.name = '" . $path[4] . "'
            AND quize_question.type = '" . $path[5] . "'
            AND quize_answer.question_id = quize_question.id
        GROUP BY 
            quize_question.id limit 5");
            if (mysqli_num_rows($sql) > 0) {
                while ($row = mysqli_fetch_array($sql)) {
                    $answers = explode(",", $row['options']);
                    $correctIndex = array_search('1', explode(",", $row['is_correct']));
                    // print_r($row['is_correct']);
                    // die();
                    $json_array['book_data'][] = array("id" => $row['id'], "question" => $row['question'], "correctIndex" => $correctIndex, "answers" => $answers);
                    // print_r($row);die();
                }
                echo json_encode($json_array['book_data']);
                return;
            } else {
                echo json_encode(["result" => "please check the data"]);
                return;
            }
        } else {
            $sql = mysqli_query($conn, "select quize.*,language.name as language from book join language on language.id=book.language_id");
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
        $logindata = json_decode(file_get_contents("php://input"));
        $language = isset($logindata->language) ? $logindata->language : '';
        $mode = isset($logindata->mode) ? $logindata->mode : '';
        $user_id = isset($logindata->user_id) ? $logindata->user_id : '';
        $score = isset($logindata->score) ? $logindata->score : '';

        $lan_sql = mysqli_query($conn, "select id from language where name='" . $language . "'");
        $lan_data = mysqli_fetch_array($lan_sql);
        $language_id = $lan_data['id'];
        // print_r($language_id);die();

        if (!empty($mode) && $mode == 'easy') {
            $next_mode = 'medium';
        } elseif (!empty($mode) && $mode == 'medium'  ) {
            $next_mode = 'hard';
        } else {
            $next_mode = 'easy';
        }
        $sql = mysqli_query($conn, "select score,id,level from achievement where user_id='" . $user_id . "' AND language_id='".$language_id."' ");
        if (mysqli_num_rows($sql) > 0) {
            $new_score =  mysqli_fetch_array($sql);
            // $new_level =  $new_score['level'];
            if($new_score['level'] == 'easy' && $mode != 'easy'){

            }else if($new_score['level'] == 'medium'){
                
            }
            $new_score =  (int)$score + (int)$new_score['score'];
            $sql = mysqli_query($conn, "update achievement set language_id='$language_id',score='$new_score',level='$mode' where user_id='$user_id' ");
        } else {
            $sql = mysqli_query($conn, "insert into achievement(user_id,language_id,score,level) values ('$user_id','$language_id','$score','$mode')");
        }

        if ($sql) {
            echo json_encode(["success" => $next_mode]);
        } else {
            echo json_encode(["error" => "Please, check the data"]);
        }
        break;
    case "DELETE":
}
