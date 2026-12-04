# 库房 UWB 通道见证设备资料

测距组在一个 slotMs 内请求并读取指定基站的 result。每个标签同一时槽仅能完成一组，基站不能参与两个同时发生的组。测量报文按 JSON 行，tag、epoch、anchor、round 共同标识观测，via 仅代表传输来源。distanceM 是双向时间测距返回的米数，quality 表示 direct、obstructed 或 status-only。基站位置和遮挡带由 maps 按现场纪元生效。距通道边界的区间和连续运动方向都可用来说明是否有实际跨越证据，单个几何点只认为是当前位置估计。
工位设置的 minSlots 是本通道要求的连续且有效观测数量下限，expiry 是当前复验请求能使用的最后时槽。基站断线期间可能补报，测量 timeSlot 不随回报顺序改变。标签与实车绑定在设备更换登记之前后各自有效。
radioMode=twr 的标签使用 distanceM。radioMode=tdoa 的标签在同一轮发出一次广播，基站各自记录 rxTimestampNs。时钟校正记录 stationClock 指定适用地图、基站、左闭右开的时槽区间、相对公共参考时钟的 offsetNs 与保守误差 boundNs。时间单位纳秒，往返测距与到达时间差均以米制坐标表达。时差要使用同一发射轮次，不跨不同定位发射；重复副本的 fromGateway 仅是转运来源。
