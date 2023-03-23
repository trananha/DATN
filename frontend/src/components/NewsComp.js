import React, {memo} from "react";
import {Row, Col} from 'antd'
function NewsComp() {
    return (
        <div className="main-content">
            <div className="name-title">TIN TỨC</div>
            <Row>
                <Col md={16} sm={24} className="list-news">
                    sfsdg
                </Col>
                <Col md={8} sm={24}>
                    sdsg
                </Col>
            </Row>

        </div>
    )
}
export default memo(NewsComp)
