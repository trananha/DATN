import React, {memo} from "react";
import {Select, Table, Space} from "antd";
import times from "../../utils/time";

function ShowTimeMovie () {

    const columns = [
        {
            title: 'Chi nhánh',
            dataIndex: 'branch',
            key: 'branch',
        },
        {
            title: 'Giờ chiếu',
            dataIndex: 'time',
            key: 'time',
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
            render: () => (
                <Space size="middle">
                    <span>Đặt vé</span>
                </Space>
            )
        }
    ]
    const fakeData = [
        {
            key: '1',
            branch: 'Chi nhánh 1',
            time: '20:00',
            status: 'Còn vé',
        },
        {
            key: '2',
            branch: 'Chi nhánh 2',
            time: '21:00',
            status: 'Còn vé',
        },
    ]



    return (
        <div className="box-shadow showtime-movie-wrapper">
            <div className="name-title">
                <span>LỊCH CHIẾU</span>
                <div className="filter">
                    <Select
                        defaultValue="Tất cả"
                        style={{ width: 120 }}
                        options={times.map(time => ({
                            value: time,
                            label: time
                        }))}
                    />
                    <Select
                        defaultValue="all"
                        style={{ width: 200 }}
                        options={[
                        {
                            value: "all",
                            label: "Tất cả rạp chiếu"
                        },
                        {
                            value: "1",
                            label: "Chi nhánh 1"
                        }
                        ]}
                    />
                </div>
            </div>
            <Table
                columns={columns}
                dataSource={fakeData}
            />
        </div>
    )
}
export default memo(ShowTimeMovie)