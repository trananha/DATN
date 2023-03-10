import {React, memo, useEffect, useState, useMemo} from "react"
import { Space, Table, Tag } from 'antd';
import { getSavedMovies } from "../services/GetMoviesService";
import { NavLink } from "react-router-dom";
import routeConstants from "../utils/routeConstants";
import { save } from "../services/ActionMovieService";
function WishlistComp() {

    const getMovies = () => {
      getSavedMovies()
      .then(result => {
        if (result.isSuccess) {
          setData(result.data)
        }
      })
    }

    const handleUnsave = id => {
      console.log(id)
      save(id)
        .then(result => {
          if (result.isSuccess) getMovies();
        });
    }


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
          title: 'Quốc gia',
          key: 'country',
          dataIndex: 'country',
          
        },
        {
          title: 'Action',
          key: 'action',
          render: (_, {id}) => (
            <Space size="middle">
              <span onClick={() => handleUnsave(id)}>Bỏ quan tâm</span>
              <span>Đặt vé</span>
            </Space>
          ),
        },
      ];
      const [data, setData] = useState([]);
      let displayData = [];
      useEffect(() => {
       getMovies()
      }, [])
      
      
      
      useMemo(() => {
        displayData = data.map((item) => ({
          ...item,
          key: item.id
        }))
      }, [data])

    return (
        <div className="main-content wishlist-wrapper">
            <div className="name-title">Phim đã quan tâm</div>
            <Table 
              className="manage"
              columns={columns} 
              dataSource={data}
              rowKey={setKey} 
            />
        </div>
    )
}
export default memo(WishlistComp);