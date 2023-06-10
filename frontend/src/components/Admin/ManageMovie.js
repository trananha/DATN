import React, {memo, useState, useCallback, useEffect} from "react";
import { NavLink } from "react-router-dom";
import {Table, Button, Space, Input} from "antd";
import AddMovie from "../Modal/AddMovie";
import { getAllMovies } from "../../services/MoviesService";
import routeConstants from "../../utils/routeConstants";
import { useNavigate } from "react-router-dom";
const {Search} = Input

function ManageMovie () {
    const navigate = useNavigate();

    const [data, setData] = useState([]);
    
    const [keyword, setKeyword] = useState('');
    const [movie, setMovie] = useState({});

    const [addMovieVisible, setAddMovieVisible] = useState(false);
    const [editMovieVisible, setEditMovieVisible] = useState(false);

    //const [nameMovie, setNameMovie] = useState('');

    const handleCloseAddMovie = useCallback(() => {
        setAddMovieVisible(false);
    }, [])

    const handleCloseEditMovie = useCallback(() => {
        setEditMovieVisible(false);
    }, [])


    // const [deleteMovieVisible, setDeleteMovieVisible] = useState(false);
    // const handleCloseDeleteMovie = useCallback(() => {
    //     setDeleteMovieVisible(false);
    // }, [])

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
            title: 'Quốc gia',
            dataIndex: 'country',
            key: 'country',
        },
        {
            title: 'Đạo diễn',
            dataIndex: 'director',
            key: 'director',
        },
        {
            title: 'Hãng sản xuất',
            dataIndex: 'studio',
            key: 'studio',
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, movie) => <Space size="middle">
                <span
                    onClick={() => {
                        setMovie(movie);
                        setEditMovieVisible(true)
                    }}
                >Thông tin</span>
                <span onClick={() => navigate("/admin/" + routeConstants.ADMIN_STATISTIC + `?id_movie=${movie.id}`, {replace: false})}
                >
                    Xem thống kê
                </span>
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
    }, [getMovies]) 
    return (
        <div className="main-content manage-movie manage">
            <div className="name-title">
                <span>Quản lý phim</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên phim..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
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
                dataSource={data.filter(item => item.name.includes(keyword))}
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
            {/* <DeleteMovie
                onClose={handleCloseDeleteMovie}
                isModalVisible={deleteMovieVisible}
                nameMovie={nameMovie}
            /> */}


        </div>
    )
}
export default memo(ManageMovie);
