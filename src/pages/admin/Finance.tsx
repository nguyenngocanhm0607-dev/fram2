import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, message, Table } from "antd";
import React from 'react'
import { useNavigate } from "react-router-dom";
import axios from "axios";
import type { IFinance } from "../../interface/finance";

const Finance = () => {
    const queryClient = useQueryClient()
    const navigate = useNavigate()
    const { data: finances = [], isLoading } = useQuery<IFinance[]>({
        queryKey: ['finances'],
        queryFn: async () => {
            const { data } = await axios.get(` http://localhost:3000/finances`)
            return data
        }
    })
    const mutation = useMutation({
        mutationFn: async (id: number) => {
            await axios.delete(` http://localhost:3000/finances/${id}`)
        },
        onSuccess: (_, id) => {
            message.success("xoa thanh cong");
            queryClient.setQueryData(['finances'], (oldData: IFinance[] = []) =>
                oldData.filter(item => item.id !== id))
        }
    })
    const handleDelete = async (id: number) => {
        if (!confirm("ban co chac muon xoa khong?")) return
        mutation.mutate(id)
    }
    const columns = [
        {
            title: 'Description',
            dataIndex: 'description',
        },
        {
            title: 'amount',
            dataIndex: 'amount',
        },
        {
            title: 'Date',
            dataIndex: 'date',
        },
        {
            title: 'Type',
            dataIndex: 'type',
        },


        {
            title: 'Action',
            dataIndex: 'id',
            render: (id: number) => (
                <>
                    <Button type="primary" className="mr-2">Sửa</Button>
                    <Button onClick={() => handleDelete(id)} danger>Xóa</Button>
                </>
            )
        },

    ]
    if (isLoading) return <>Loading...</>
    return (
        <div>
            <h1>Danh sach san pham</h1>
            <Button
                type="primary"
                className="mb-4"
                onClick={() => navigate('/admin/finance/add')}
            >
                Thêm mới sản phẩm
            </Button>

            <Table rowKey="id" dataSource={finances} columns={columns} />

        </div>
    )
}
export default Finance
