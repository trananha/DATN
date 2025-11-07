import React, {memo, useCallback, useEffect, useState} from "react";
import { filterAllShowtimes } from "../../services/ShowtimeService";
import {Table, Button, Space} from "antd";
import EditShowtime from "./../Modal/EditShowtime"
import DeleteShowtime from "../Modal/DeleteShowtime";
function Showtimes({data, nameBranch, filter}) {
    const [firstData, setFirstData] = useState([]);
    const setKey = text => {
        return text.uid
    }
    const columns = [
        {
            title: 'Phòng chiếu',
            dataIndex: 'room',
            key: 'room',
            render: (_, text) => (
                <span>{text.room.name || ""}</span>
            )
        },
        {
            title: 'Giờ chiếu',
            dataIndex: 'show_time',
            key: 'show_time',
        },
        {
            title: 'Phim',
            dataIndex: 'movie',
            key: 'movie',
            render: (_, text) => (
                <span>{text.movie.name || ""}</span>
            )
        },
      
        {
            title: 'Tình trạng',
            dataIndex: 'is_sold_out',
            key: 'is_sold_out',
            render: (_, text) => (
                <span>{text.is_soldout? "Đã hết vé": "Còn vé"}</span>
            )
        },
        {
            title: 'Số vé đã bán',
            dataIndex: 'num_seats_sold',
            key: 'num_seats_sold',
           
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, showtime) => (<Space>
                <Button 
                    type="primary"
                    onClick={() => {
                        setShowtime(showtime);
                        setIsCustomModalVisible(true);
                    }}
                >
                        Chỉnh sửa
                </Button>
                <Button 
                    type="secondary"
                    onClick={() => {
                        setShowtime(showtime);
                        setIsDeleteModalVisible(true)
                    }}
                >Xoá</Button>
            </Space>)
        }
    ]
    const [showtime, setShowtime] = useState({});
    const [isCustomModalVisible, setIsCustomModalVisible] = useState(false);
    const handleCloseCustomModal = useCallback(() => {
        setIsCustomModalVisible(false)
    }, [])

    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
    const handleDeleteCloseModal = useCallback(() => {
        setIsDeleteModalVisible(false)
    }, [])





    useEffect(() => {
        filterAllShowtimes({})
            .then(result => {
                if (result.isSuccess) {
                    setFirstData(result.data.showtime)
                }
            })
    }, [])

    return(
        <>
            <Table
                columns={columns}
                dataSource={data? data: firstData}
                clasName="table"
                rowKey={setKey}
                pagination={null}
                title={() => <span>{nameBranch} </span>}
            />
            {
                isCustomModalVisible && (
                    <EditShowtime
                        showtime={showtime}
                        onClose={handleCloseCustomModal}
                        isModalVisible={isCustomModalVisible}
                        filter={filter}
                    />
                )
            }
            {
                isDeleteModalVisible && (
                    <DeleteShowtime
                        uid={showtime.uid}
                        onClose={handleDeleteCloseModal}
                        isModalVisible={isDeleteModalVisible}
                        filter={filter}
                    />
                )
            }
            
        </>
        
    )
}
export default memo(Showtimes)