import React, {memo, useState, useCallback, useEffect} from "react";
import { NavLink } from "react-router-dom";
import {Table, Button, Space, Input} from "antd";
import AddMovie from "../Modal/AddMovie";
import DeleteMovie from "../Modal/DeleteMovie";
import { getAllMovies } from "../../services/MoviesService";
import routeConstants from "../../utils/routeConstants";
const {Search} = Input

function ManageMovieComp () {

    const [data, setData] = useState([]);
    const [movie, setMovie] = useState({});

    const [addMovieVisible, setAddMovieVisible] = useState(false);
    const [editMovieVisible, setEditMovieVisible] = useState(false);

    const [nameMovie, setNameMovie] = useState('');

    const handleCloseAddMovie = useCallback(() => {
        setAddMovieVisible(false);
    }, [])

    const handleCloseEditMovie = useCallback(() => {
        setEditMovieVisible(false);
    }, [])


    const [deleteMovieVisible, setDeleteMovieVisible] = useState(false);
    const handleCloseDeleteMovie = useCallback(() => {
        setDeleteMovieVisible(false);
    }, [])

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
            title: 'Tình trạng',
            dataIndex: 'status',
            key: 'status',
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, movie) => <Space size="middle">
                <span>Xem suất chiếu</span>
                <span
                    onClick={() => {
                        setMovie(movie);
                        setEditMovieVisible(true)
                    }}
                >Thông tin</span>
                <span onClick={() => {
                    setNameMovie(movie.name)
                    setDeleteMovieVisible(true)
                }}>Xoá</span>
            </Space>
        }
    ]

    const getMovies = useCallback(() => {
        getAllMovies()
            .then(result => {
                if (result.isSuccess) setData(result.data)
            })
    }, [])

    useEffect(() => {
        getMovies();
    }, []) 
    console.log(data)

    return (
        <div className="main-content manage-movie manage">
            <div className="name-title">
                <span>QUẢN LÝ PHIM</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên phim..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                    />
                    <Button 
                        type="primary"
                        onClick={() => setAddMovieVisible(true)}
                    >Thêm phim
                    </Button>
                  
                  
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data}
                clasName="table"
                rowKey={setKey} 
            />
            {
                addMovieVisible && (
                    <AddMovie
                        onClose={handleCloseAddMovie}
                        isModalVisible={addMovieVisible}  
                        getMovies={getMovies}
                        type="add"
                />)
            }
            {
                editMovieVisible && (
                    <AddMovie
                        onClose={handleCloseEditMovie}
                        isModalVisible={editMovieVisible}  
                        getMovies={getMovies}
                        type="edit"
                        movieData={movie}
                />)
            }
            <DeleteMovie
                onClose={handleCloseDeleteMovie}
                isModalVisible={deleteMovieVisible}
                nameMovie={nameMovie}
            />


        </div>
    )
}
export default memo(ManageMovieComp);
