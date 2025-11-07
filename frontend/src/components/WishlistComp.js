import {React, memo, useEffect, useState} from "react"
import { Space, Table} from 'antd';
import { getSavedMovies } from "../services/MoviesService";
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
          title: 'Thời lượng',
          dataIndex: 'duration',
          key: 'duration',
          render: (_, movie) => <span>{movie.duration || 0} phút</span>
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
              <NavLink to={routeConstants.BOOKTICKET_ROUTE + `?id=${id}`}>Đặt vé</NavLink>
            </Space>
          ),
        },
      ];
      const [data, setData] = useState([]);
      useEffect(() => {
       getMovies()
      }, [])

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