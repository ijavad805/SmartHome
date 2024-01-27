import { SwapOutlined } from "@ant-design/icons";
import { Button, Drawer } from "antd";
import { CheckboxDevice } from "components/cards/device-card";
import { devices } from "components/cards/device-card/devices";
import { useState } from "react";
interface IProps {}
export const ActiveDevices: React.FC<IProps> = () => {
    const [visible, setVisible] = useState(false);
    const [actives, setActives] = useState<(keyof typeof devices)[]>(["airConditioner", "bulb"]);

    return (
        <>
            <Button onClick={() => setVisible(true)} type="text" icon={<SwapOutlined />}>
                {actives.length} Device Selected
            </Button>
            <Drawer open={visible} onClose={() => setVisible(false)} title={"Select devices"}>
                {(Object.keys(devices) as unknown as (keyof typeof devices)[]).map(item => (
                    <CheckboxDevice
                        device={item}
                        onChange={checked => {
                            if (checked) {
                                setActives([...actives, item]);
                            } else {
                                setActives(actives.filter(i => i !== item));
                            }
                        }}
                        value={actives.includes(item)}
                    />
                ))}
            </Drawer>
        </>
    );
};
