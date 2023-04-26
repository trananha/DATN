import React, {memo, useState, useEffect, useContext} from "react";
import {Table, Button, Input, Select, DatePicker, Space} from "antd";
import { filterAllShowtimes } from "../../services/ShowtimeService";
import { getAllBranchs } from "../../services/BranchService";
import Showtimes from "./Showtimes";
import moment from "moment";

function ManageShowtimeComp () {
    const [showtimes, setShowtimes] = useState();
    const [branchs, setBranchs] = useState([]);
    const [branch, setBranch] = useState();
    const [date, setDate] = useState();
  

    const handleFilterShowtime = () => {
        const data = {
            date,
            branch_id: branch.id
        }
        filterAllShowtimes(data)
            .then(result => {
                if (result.isSuccess) {
                    setShowtimes(result.data.showtime);
                    setBranch({
                        ...branch,
                        name: result.data.branch.name
                    })
                }
            })
    }


    useEffect(() => {
        getAllBranchs()
            .then(result => {
                if (result.isSuccess) {
                    setBranchs(result.data);
                    setBranch({
                        name: result.data[0].name,
                        id: result.data[0].id
                    })
                }
            })
    }, [])
   
    return (
        <div className="main-content manage manage-showtime">
            <div className="name-title">
                <span>Quản lý suất chiếu</span>
                <div className="action">
                    <DatePicker
                        className="filter-item"
                        placeholder="Chọn ngày"
                        format="DD-MM-YYYY"
                        defaultValue={moment()}
                        onChange={(date, dateString) => setDate(dateString)}

                    />
                    <Select
                        className="filter-item"
                        placeholder="Chọn chi nhánh"
                        style={{width: 180}}
                        options={branchs.map((item) => ({
                            label: item.name,
                            value: item.id
                        }))}
                        onChange={value => setBranch({
                            ...branch,
                            id: value
                        })}

                    />
                    <Button
                        type="primary"
                        onClick={handleFilterShowtime}
                    >
                        Áp dụng
                    </Button>
                    
                </div>
            </div>
            <Showtimes
                data={showtimes}
                nameBranch={branch?.name || ""}
                filter={handleFilterShowtime}
            />
        </div>
    )
}
export default memo(ManageShowtimeComp);
