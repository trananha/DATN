import React, {memo, useCallback, useEffect, useState} from "react";
import { filterAllShowtimes } from "../../services/ShowtimeService";
import {Table, Button, Space} from "antd";
import EditShowtime from "./../Modal/EditShowtime"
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
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, showtime) => (<Space>
                <Button 
                    type="primary"
                    onClick={() => {
                        setShowtime(showtime);
                        setIsModalVisible(true);
                    }}
                >
                        Chỉnh sửa
                </Button>
                <Button type="secondary">Xoá</Button>
            </Space>)
        }
    ]
    const [showtime, setShowtime] = useState({});
    const [isModalVisible, setIsModalVisible] = useState(false);
    const handleCloseModal = useCallback(() => {
        setIsModalVisible(false)
        filter();
    }, [])

    useEffect(() => {
        filterAllShowtimes({})
            .then(result => {
                if (result.isSuccess) {
                    setFirstData(result.data.showtime)
                }
            })
    }, [])

    console.log(firstData)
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
                isModalVisible && (
                    <EditShowtime
                        showtime={showtime}
                        onClose={handleCloseModal}
                        isModalVisible={isModalVisible}
                    />
                )
            }
            
        </>
        
    )
}
export default memo(Showtimes)