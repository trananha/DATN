import React, {memo, useState, useEffect} from "react";
import { Comment, Avatar, Select, Input, Button, notification, Form, Row, Col, Pagination } from "antd";
import { DislikeFilled, DislikeOutlined, LikeFilled, LikeOutlined, UserOutlined } from '@ant-design/icons';
import { getAllComments, likeComment, sendComment, dislikeComment } from "../services/CommentService";
const {TextArea} = Input;

function CommentItem({data}) {
  const [comment, setComment] = useState(data);
  const token = JSON.parse(localStorage.getItem('token'));
  const styleIcon = {
    fontSize: '20px',
    color: '#dd650f'
  }

  const handleLike = () => {
    if (token) {
      likeComment(data.id)
        .then(result => {
          if (result.isSuccess) {
            setComment(result.data);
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
          if (result.isSuccess) setComment(result.data);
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
      {comment.like ? <LikeFilled style={styleIcon}/> : <LikeOutlined style={styleIcon}/>}
      <span className="comment-action">{comment.num_like || 0}</span>
    </span>
    ,
    <span onClick={handleDislike}>
      {comment.dislike? <DislikeFilled style={styleIcon}/> : <DislikeOutlined style={styleIcon}/>}
      <span className="comment-action">{comment.num_dislike || 0}</span>
    </span>
  ];
  return (
    <Comment
      actions={actions}
      author={comment.user.nick_name || "No data"}
      datetime={comment.created_at.slice(0, 10) || "No data"}
      avatar={<Avatar icon={<UserOutlined/>} alt="avt"/>}
      content={comment.content}
    />
  )
}

function CommentComp(props) {
    const [comments, setComments] = useState([]);
    const token = JSON.parse(localStorage.getItem("token"));
    const [page, setPage] = useState(1);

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
    console.log(page)
    return(
        <div className="box-shadow comment-wrapper">
          <Row
            gutter={24}
          >

            <Col lg={12} className="comment">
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
              {
                comments? <Pagination 
                  className="pagination"
                  defaultCurrent={1} 
                  pageSize={5}
                  onChange= {(value) => setPage(value)}
                  total={comments.length} 
                /> : <></>
              }
            
            </Col>
            <Col lg={12} className="input-comment">
              <h1>Để lại một bình luận</h1>
              {
                (token)?  
                  <Comment
                    avatar={<Avatar icon={<UserOutlined/>} alt="avt"/>}
                    content={
                      <Form
                        className="form"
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
            
            </Col>
          </Row>
          
            
        </div>
    
        
    )
}
export default memo(CommentComp);