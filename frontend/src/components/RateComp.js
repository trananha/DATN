import React, {memo, useState, useEffect} from "react";
import { Comment, Avatar, Select, Input, Button, notification, Form, Row, Col, Pagination, Rate} from "antd";
import { UserOutlined } from '@ant-design/icons';
import { rate } from "../services/ActionMovieService";
const {TextArea} = Input;

function RateItem({data}) {

  return (
    <Comment
      author={data.user.nick_name || "No data"}
      datetime={data.created_at.slice(0, 10) || "No data"}
      avatar={<Avatar icon={<UserOutlined/>} alt="avt"/>}
      content={
        <Rate
          disabled
          defaultValue={data.point}
          count={10}
        />
      }
    />
  )
}

function RateComp(props) {
    const [comments, setComments] = useState([
      {
        user: {
          nick_name: 'Lilly Sophie',
        },
        created_at: '22/10/2022',
        point: 9
      },
      {
        user: {
          nick_name: 'Lilly Sophie',
        },
        created_at: '22/10/2022',
        point: 9
      },

    ]);
    const token = JSON.parse(localStorage.getItem("token"));
    const [page, setPage] = useState(1);

    
    const [point, setPoint] = useState(0);
    const handleRate = () => {
        const data = {
            movie_id: props.id,
            point: point
        }
        if (point !== 0) {
            rate(data).then(data => {
                if (data.isSuccess) {
                    console.log(data.data)
                    notification.success({
                        message: 'Bạn đã đánh giá phim thành công!',
                    });
                    props.getDetail(props.id);
                    props.onClose();
                }
                else {
                    notification.error({
                        message: 'Đánh giá phim không thành công'
                    })
                }
            })
        }
        else notification.warning({
            message: 'Bạn chưa chọn điểm đánh giá phim'
        })
    }





    
    console.log(page)
    return(
        <div className="box-shadow comment-wrapper">
          <Row
            gutter={24}
          >

            <Col lg={12} className="comment">
              <div className="name-title">
                  <span>ĐÁNH GIÁ</span>
              </div>
              <div className="comments">
                {
                  comments? <>
                    {
                      (comments.length > 0) ? comments.map((item, index) => 
                        <RateItem 
                          key={index}
                          data={item}
                        />
                      ) : <span className="no-comment-text">Chưa có đánh giá nào.</span>
                    }
                  </>
                  : <span>Không thể lấy đánh giá</span>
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
              <h1 className="name-title">ĐỂ LẠI ĐÁNH GIÁ</h1>
              {
                (token)?  
                  <Comment
                    avatar={<Avatar icon={<UserOutlined/>} alt="avt"/>}
                    content={
                     <div className="rate-content">
                         <Rate 
                            onChange={setPoint} 
                            value={point}
                            count={10}
                              
                          />
                          <Button
                            onClick={handleRate}
                            type="primary"
                          >
                            Gửi đánh giá
                          </Button>
                     </div>
                    }
                  /> : <span>Đăng nhập để gửi đánh giá</span>
              }
            
            </Col>
          </Row>
          
            
        </div>
    
        
    )

}

export default memo(RateComp);