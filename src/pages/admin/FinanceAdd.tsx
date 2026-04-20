import { Button, Form, Input, InputNumber, Select, message } from "antd";
import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import type { IFinance } from "../../interface/finance";

const FinanceAdd = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: async (data: IFinance) => {
            const res = await axios.post("http://localhost:3000/finances", data);
            return res.data;
        },
        onSuccess: () => {
            message.success("Thêm thành công");
            queryClient.invalidateQueries({ queryKey: ["finances"] });

            navigate("/admin/finance");
        },
        onError: () => {
            message.error("Thêm thất bại");
        }
    });

    const onFinish = (values: IFinance) => {
        if (!confirm("ban co muon them moi khong?")) return
        mutation.mutate(values);
    };

    return (
        <div>
            <h1>Thêm mới khoản thu/chi</h1>

            <Form
                onFinish={onFinish}
                labelCol={{ span: 8 }}
                wrapperCol={{ span: 16 }}
                style={{ maxWidth: 600 }}
            >
                <Form.Item
                    label="Mô tả"
                    name="description"
                    rules={[{ required: true, message: "Nhập mô tả!" }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Số tiền"
                    name="amount"
                    rules={[
                        { required: true, message: "Nhập số tiền!" },
                        { type: "number", min: 1 }
                    ]}
                >
                    <InputNumber style={{ width: "100%" }} />
                </Form.Item>

                <Form.Item
                    label="Ngày"
                    name="date"
                    rules={[{ required: true, message: "Chọn ngày!" }]}
                >
                    <Input type="date" />
                </Form.Item>

                <Form.Item
                    label="Loại"
                    name="type"
                    rules={[{ required: true, message: "Chọn loại!" }]}
                >
                    <Select
                        options={[
                            { label: "Thu", value: "Thu" },
                            { label: "Chi", value: "Chi" }
                        ]}
                    />
                </Form.Item>

                <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
                    <Button type="primary" htmlType="submit">
                        Thêm
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default FinanceAdd;