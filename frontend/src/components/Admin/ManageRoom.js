import React, {memo, useState, useCallback, useEffect} from "react";
import {Table, Button, Space, Input} from "antd";
import AddRoom from "../Modal/AddRoom";
import { getRooms } from "../../services/RoomService";
import { useLocation, useNavigate } from "react-router-dom";
const {Search} = Input


function ManageRoom () {
    const navigate = useNavigate();
    const idBranch = useLocation().search;
    const id = new URLSearchParams(idBranch).get("id_branch");

    
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');
    //const [room, setRoom] = useState({})

    const [addRoomVisible, setAddRoomVisible] = useState(false);
    //const [nameRoom, setNameRoom] = useState('');
    const handleCloseAddRoom = useCallback(() => {
        setAddRoomVisible(false);
    }, [])


    // const [editRoomVisible, setEditRoomVisible] = useState(false);
    // const handleCloseEditRoom = useCallback(() => {
    //     setEditRoomVisible(false);
    // }, [])

    // const [deleteRoomVisible, setDeleteRoomVisible] = useState(false);
    // const handleCloseDeleteRoom = useCallback(() => {
    //     setDeleteRoomVisible(false);
    // }, [])

    const setKey = text => {
        return text.id
    }
    const columns = [
        {
            title: 'Tên phòng chiếu',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Số hàng',
            dataIndex: 'num_column',
            key: 'num_column',
        },
        {
            title: 'Số hàng',
            dataIndex: 'num_row',
            key: 'num_row',
        },
        {
            title: 'Số ghế',
            dataIndex: 'seat',
            key: 'seat',
            render: (_, room) => <span>{room.num_column * room.num_row}</span>
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, room) => <Space size="middle">
                {/* <span
                    onClick={() => {
                        setEditRoomVisible(true);
                        setRoom(room)
                    }}
                >Thông tin</span> */}
                <Button
                    type="secondary"
                    onClick={() => navigate("/admin/chairs?id_room=" + room.id, {replace: false})}
                >
                    Quản lý ghế
                </Button>
                {/* <span onClick={() => {
                    setNameRoom(room.name)
                    setDeleteRoomVisible(true)
                }}>Xoá</span> */}
            </Space>
        }
    ]
    

    const getAllRooms = useCallback(() => {
        getRooms(id)
            .then(result => {
                if (result.isSuccess) {
                    setData(result.data)
                    
                }
            })
    }, [id])

    useEffect(() => {
        getAllRooms();
    }, [getAllRooms])


    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>Quản lý phòng chiếu</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên phòng chiếu..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
                    />
                    <Button 
                        type="primary"
                        onClick={() => setAddRoomVisible(true)}
                    >Thêm phòng chiếu
                    </Button>
                    {
                        addRoomVisible &&
                        <AddRoom
                            onClose={handleCloseAddRoom}
                            isModalVisible={addRoomVisible}
                            idBranch={id}
                            getRooms={getAllRooms}
                            type="add"
                        />

                    }
                    {/* {
                        editRoomVisible &&
                        <AddRoom
                            onClose={handleCloseEditRoom}
                            isModalVisible={editRoomVisible}
                            idBranch={id}
                            type="edit"
                            room={room}
                            getRooms={getAllRooms}
                            
                        />

                    } */}
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data.filter(item => item.name.includes(keyword))}
                clasName="table"
                rowKey={setKey}
            />
            {/* {
                deleteRoomVisible &&
                <DeleteRoom
                    onClose={handleCloseDeleteRoom}
                    isModalVisible={deleteRoomVisible}
                    nameRoom={nameRoom}
                />
            } */}


        </div>
    )
}
export default memo(ManageRoom);
