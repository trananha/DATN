import React, {memo, useEffect, useState} from "react";
import { filterAllShowtimes } from "../../services/ShowtimeService";
import {Table, Button, Input, Select, DatePicker, Space} from "antd";
function Showtimes({data, nameBranch}) {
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
            render: () => (<Space>
                <Button type="primary">Chỉnh sửa</Button>
                <Button type="secondary">Xoá</Button>
            </Space>)
        }
    ]

    useEffect(() => {
        filterAllShowtimes({})
            .then(result => {
                if (result.isSuccess) {
                    setFirstData(result.data.showtime)
                }
            })
    }, [])


    return(
        <Table
            columns={columns}
            dataSource={data? data: firstData}
            clasName="table"
            rowKey={setKey}
            pagination={null}
            title={() => <span>{nameBranch} </span>}
        />
    )
}
export default memo(Showtimes)