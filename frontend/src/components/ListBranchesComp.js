import {React, memo} from "react";

function ListBranchesComp() {
    const fakeData = [
        {
            name: 'CGV Pandora City',
            address: '1/1 Trường Chinh, Quận Tân Phú, TP Hồ Chí Minh',
        },
        {
            name: 'CGV Crescent Mall',
            address: 'Lầu 5, Crescent Mall, Đại Lộ Nguyễn Văn Linh, Phú Mỹ Hưng, Q.7, TP Hồ Chí Minh'
        },
        {
            name: 'CGV Thảo Điền Pearl',
            address: 'Tầng 2, Thảo Điền Mall, 12 Quốc Hương, Phường Thảo Điền, Quận 2, TP. Hồ Chí Minh',
        },
    ]
    return (
        <div className="main-content">
            <div className="name-title">Rạp chiếu</div>
            <div className="list-branches">
                {fakeData.map((item, key) => 
                    <div className="branch-item box-shadow" key={key}>
                        <div>
                            <h1>{item.name}</h1>
                            <span>{item.address}</span>
                        </div>
                        <button className="btn">Xem chi tiết</button>
                    </div>
                )}
            </div>
        </div>
    )
}
export default memo(ListBranchesComp)