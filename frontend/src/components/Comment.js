import React, {memo, useState} from "react";
import { Comment, Avatar, Select, Input, Button } from "antd";
import { DislikeFilled, DislikeOutlined, LikeFilled, LikeOutlined } from '@ant-design/icons';
const {TextArea} = Input
function CommentComp() {
    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);
    const [action, setAction] = useState(null);
    const like = () => {
        setLikes(1);
        setDislikes(0);
        setAction('liked');
      };
    
      const dislike = () => {
        setLikes(0);
        setDislikes(1);
        setAction('disliked');
      };
    
      const actions = [
        
        <span onClick={like}>
        {action === 'liked' ? <LikeFilled/> : <LikeOutlined/>}
        <span className="comment-action">{likes}</span>
        </span>
        ,
        
        <span onClick={dislike}>
        {action === 'disliked' ? <DislikeFilled/> : <DislikeOutlined/>}
        <span className="comment-action">{dislikes}</span>
        </span>
       
        
      ];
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
            <Comment
                actions={actions}
                author="Nguyễn Thị Thanh Mai"
                datetime="22-10-2022"
                avatar={<Avatar src="/avatar.jpg" alt="avt"/>}
                content={
                <p>
                    Một bộ phim hay!
                </p>
                }
            />
            <Comment
                actions={actions}
                author="Thiên Thy"
                datetime="22-10-2022"
                avatar={<Avatar src="/avatar.jpg" alt="avt"/>}
                content={
                <p>
                    Một bộ phim hay!
                </p>
                }
            />
          </div>
          <div className="input-comment">
            <Comment
              avatar={<Avatar src="/avatar.jpg" alt="avt"/>}
              content={
                <>

                  <TextArea rows={4} />
                  <Button type="primary">Gửi bình luận</Button>
                </>
              }
            />
          </div>
            
        </div>
    
        
    )
}
export default memo(CommentComp);