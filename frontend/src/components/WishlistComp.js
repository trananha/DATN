import {React, memo, useEffect, useState, useMemo} from "react"
import { Space, Table, Tag } from 'antd';
import { getSavedMovies } from "../services/GetMoviesService";
import { NavLink } from "react-router-dom";
import routeConstants from "../utils/routeConstants";

function WishlistComp() {
    const setKey = text => {
      return text.id
    }
    const columns = [
        {
          title: 'Tên phim',
          dataIndex: 'name',
          key: 'name',
          render: (_, {id, name}) => <NavLink to={routeConstants.MOVIEDETAIL_ROUTE + `?id=${id}`}>{name}</NavLink>,
        },
        {
          title: 'Ngày công chiếu',
          dataIndex: 'publish_date',
          key: 'publish_date',
        },
        {
          title: 'Tags',
          dataIndex: 'tags',
          key: 'tags',
          render: (_, {tags}) => {
            return (
            <>
              {
              
              tags.map((tag) => {
                return (
                  <Tag color={'#e9b738'} key={tag.id}>
                    {tag.name.toUpperCase()}
                  </Tag>
                );
              })}
            </>
          )},
        },
        {
          title: 'Quốc gia',
          key: 'country',
          dataIndex: 'country',
          
        },
        {
          title: 'Action',
          key: 'action',
          render: () => (
            <Space size="middle">
              <span>Bỏ quan tâm</span>
              <span>Đặt vé</span>
            </Space>
          ),
        },
      ];
      const [data, setData] = useState([]);
      let displayData = [];
      useEffect(() => {
        getSavedMovies()
          .then(result => {
            if (result.isSuccess) {
              console.log(result)
              setData(result.data)
            }
          })
      }, [])
      
      useMemo(() => {
        displayData = data.map((item) => item.movie)
      }, [data])

    return (
        <div className="main-content wishlist-wrapper">
            <div className="name-title">Phim đã quan tâm</div>
            <Table 
              columns={columns} 
              dataSource={displayData}
              rowKey={setKey} 
            />
        </div>
    )
}
export default memo(WishlistComp);