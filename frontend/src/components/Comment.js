import React, {memo, useState, useEffect} from "react";
import { Comment, Avatar, Select, Input, Button, notification, Form } from "antd";
import { DislikeFilled, DislikeOutlined, LikeFilled, LikeOutlined } from '@ant-design/icons';
import { getAllComments, likeComment, sendComment, dislikeComment } from "../services/CommentService";
const {TextArea} = Input;

function CommentItem({data, getAllComments}) {
  const token = JSON.parse(localStorage.getItem('token'));
  

  const handleLike = () => {
    if (token) {
      likeComment(data.id)
        .then(result => {
          if (result.isSuccess) {
            console.log(result.data);
            getAllComments();
          }
          else notification.error({
            message: 'Thích bình luận không thành công',
          })
        });
    }
    else notification.warning({
      message: 'Vui lòng đăng nhập để thích bình luận'
    })
  }

  const handleDislike = () => {
    if (token) {
      dislikeComment(data.id)
        .then(result => {
          if (result.isSuccess) getAllComments();
          else notification.error({
            message: 'Không thích bình luận không thành công',
          })
        });
    }
    else notification.warning({
      message: 'Vui lòng đăng nhập để thích bình luận'
    })
  }

  const actions = [
    <span onClick={handleLike}>
      {data.like ? <LikeFilled/> : <LikeOutlined/>}
      <span className="comment-action">{data.num_like || 0}</span>
    </span>
    ,
    <span onClick={handleDislike}>
      {data.dislike? <DislikeFilled/> : <DislikeOutlined/>}
      <span className="comment-action">{data.num_dislike || 0}</span>
    </span>
  ];
  return (
    <Comment
      actions={actions}
      author={data.user.nick_name || "No data"}
      datetime={data.created_at.slice(0, 10) || "No data"}
      avatar={<Avatar src="/avatar.jpg" alt="avt"/>}
      content={data.content}
    />
  )
}

function CommentComp(props) {
    const [comments, setComments] = useState([]);
    const token = JSON.parse(localStorage.getItem("token"));


    const handleGetComments = () => {
      getAllComments(props.id)
      .then(result => {
        console.log(result);
        setComments(result.data);
      });
    }

    useEffect(() => {
      handleGetComments();
    }, [props.id])
    console.log("test");



    const handleSendComment = (value) => {
      sendComment({
        ...value,
        movie_id: props.id,
      })
        .then(result => {
          if (result.isSuccess) handleGetComments();
          else notification.error({
            message: "Không thể gửi bình luận"
          })
        });
    }

    return(
        <div className="box-shadow comment-wrapper">
          <div className="name-title">
              <span>BÌNH LUẬN</span>
              <Select
                defaultValue="newest"
                style={{ width: 160 }}
                options={[
                  {
                    value: "newest",
                    label: "Mới nhất"
                  },
                  {
                    value: "recommended",
                    label: "Phù hợp nhất"
                  }
                ]}
              />
          </div>
          <div className="comments">
            {
              comments? <>
                {
                  (comments.length > 0) ? comments.map((item, index) => 
                    <CommentItem 
                      key={index}
                      data={item}
                      getAllComments={handleGetComments}
                    />
                  ) : <span className="no-comment-text">Chưa có bình luận nào.</span>
                }
              </>
              : <span>Không thể lấy bình luận</span>
            }
          </div>
          <div className="input-comment">
            {
              (token)?  
                <Comment
                  avatar={<Avatar src="/avatar.jpg" alt="avt"/>}
                  content={
                    <Form
                      onFinish={handleSendComment}
                    >
                      <Form.Item
                        name="content"
                        rules={[
                          {
                              required: true,
                              message: 'Vui lòng nhập nội dung bình luận!'
                          }
                      ]}

                      >
                        <TextArea rows={4} />
                      </Form.Item>
                      <Form.Item>
                        <Button type="primary" htmlType="submit">Gửi bình luận</Button>
                      </Form.Item>
                    </Form>
                  }
                /> : <span>Đăng nhập để gửi bình luận</span>
            }
           
          </div>
            
        </div>
    
        
    )
}
export default memo(CommentComp);