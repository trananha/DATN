import {React, memo} from "react"
import { Space, Table, Tag } from 'antd';


function WishlistComp() {
    const columns = [
        {
          title: 'Tên phim',
          dataIndex: 'name',
          key: 'name',
          render: (text) => <a>{text}</a>,
        },
        {
          title: 'Ngày công chiếu',
          dataIndex: 'publish_date',
          key: 'publish_date',
        },
        {
          title: 'Tags',
          dataIndex: 'tags',
          key: 'tags',
          render: (_, { tags }) => (
            <>
              {tags.map((tag) => {
                return (
                  <Tag color={'#e9b738'} key={tag}>
                    {tag.toUpperCase()}
                  </Tag>
                );
              })}
            </>
          ),
        },
        {
          title: 'Tình trạng',
          key: 'status',
          dataIndex: 'status',
          
        },
        {
          title: 'Action',
          key: 'action',
          render: () => (
            <Space size="middle">
              <a>Bỏ quan tâm</a>
              <a>Đặt vé</a>
            </Space>
          ),
        },
      ];
      const data = [
        {
          key: '1',
          name: 'Conan Movie 6',
          publish_date: '22/10/2022',
          tags: ['hoạt hình', 'trinh thám', 'hành động'],
          status: 'Đang công chiếu'
        },
        {
          key: '2',
          name: 'Avatar: The way of Water',
          publish_date: '22/11/2022',
          tags: ['hành động'],
          status: 'Chưa công chiếu'
        },
        {
            key: '3',
            name: 'Conan Movie 6',
            publish_date: '22/10/2022',
            tags: ['hoạt hình', 'trinh thám', 'hành động'],
            status: 'Đang công chiếu'
          },
          {
            key: '4',
            name: '49 ngày',
            publish_date: '22/11/2022',
            tags: ['tình cảm', 'lãng mạn'],
            status: 'Không còn công chiếu'
          },
          {
            key: '5',
            name: 'Conan Movie 6',
            publish_date: '22/10/2022',
            tags: ['hoạt hình', 'trinh thám', 'hành động'],
            status: 'Đang công chiếu'
          },
          {
            key: '6',
            name: 'Avatar: The way of Water',
            publish_date: '22/11/2022',
            tags: ['hành động'],
            status: 'Chưa công chiếu'
          },
          {
            key: '7',
            name: 'Conan Movie 6',
            publish_date: '22/10/2022',
            tags: ['hoạt hình', 'trinh thám', 'hành động'],
            status: 'Đang công chiếu'
          },
          {
            key: '8',
            name: 'Avatar: The way of Water',
            publish_date: '22/11/2022',
            tags: ['hành động'],
            status: 'Chưa công chiếu'
          },
          {
            key: '9',
            name: 'Conan Movie 6',
            publish_date: '22/10/2022',
            tags: ['hoạt hình', 'trinh thám', 'hành động'],
            status: 'Đang công chiếu'
          },
          {
            key: '10',
            name: 'Avatar: The way of Water',
            publish_date: '22/11/2022',
            tags: ['hành động'],
            status: 'Chưa công chiếu'
          },
      ];

    return (
        <div className="main-content wishlist-wrapper">
            <div className="name-title">Phim đã quan tâm</div>
            <Table columns={columns} dataSource={data} />
        </div>
    )
}
export default memo(WishlistComp);