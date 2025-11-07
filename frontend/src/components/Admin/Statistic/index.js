import React, {memo, useState, useEffect} from "react";
import { Row, Col, Card} from "antd";
import { getDetailMovie, statistic } from "../../../services/MoviesService";
import { useLocation } from "react-router-dom";
import { StarFilled, HeartFilled, VideoCameraFilled, MoneyCollectFilled } from "@ant-design/icons";
import EChart from "./EChart";

function Statistic () {
    const [data, setData] = useState({});
    const [dataStatistic, setDataStatistic] = useState();
    const movieID = useLocation().search;
    const id = new URLSearchParams(movieID).get("id_movie");
   

    useEffect(() => {
        getDetailMovie(id)
            .then(result => {
                if (result.isSuccess) setData(result.data)
            })
        statistic({movie_id: id})
            .then(result => {
                if (result.isSuccess) setDataStatistic(result.data)
            })
    }, [id])
    console.log(dataStatistic)
    
    return (
        <div className="main-content statistic">
            <div className="name-title">
                <span>{data.name || "Nodata"}</span>
            </div>
           
            <div className="number">

                <Row gutter={12}>
                    <Col sm={12} md={12} lg={6}>
                        <Card>
                            <div className="card-wrapper">
                                <div className="content">
                                    <div className="label">Rating</div>
                                    <div className="value">{data.rating || ""} ({data.num_rating || ""})</div>
                                </div>
                                <div className="icon">
                                    <StarFilled
                                    />
                                </div>

                            </div>
                        </Card>
                    </Col>
                    <Col sm={12} md={12} lg={6}>
                        <Card>
                            <div className="card-wrapper">
                                <div className="content">
                                    <div className="label">Quan tâm</div>
                                    <div className="value">{data.num_save || ""}</div>
                                </div>
                                <div className="icon">
                                    <HeartFilled
                                    />
                                </div>

                            </div>
                        </Card>
                    </Col>
                    <Col sm={12} md={12} lg={6}>
                        <Card>
                            <div className="card-wrapper">
                                <div className="content">
                                    <div className="label">Suất chiếu</div>
                                    <div className="value">{(dataStatistic && dataStatistic.num_showtime) || 0}</div>
                                </div>
                                <div className="icon">
                                    <VideoCameraFilled
                                    />
                                </div>

                            </div>
                        </Card>
                    </Col>
                    <Col sm={12} md={12} lg={6}>
                        <Card>
                            <div className="card-wrapper">
                                <div className="content">
                                    <div className="label">Doanh thu</div>
                                    <div className="value">{(dataStatistic && dataStatistic.revenue) || ""} $</div>
                                </div>
                                <div className="icon">
                                    <MoneyCollectFilled
                                    />
                                </div>

                            </div>
                        </Card>
                    </Col>
                    
                </Row>
            </div>
            <div className="chart">
                <EChart data={(dataStatistic && dataStatistic.previous_week) }/>
                


            </div>


        </div>
    )
}
export default memo(Statistic);
