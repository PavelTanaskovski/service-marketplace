// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ServiceMarketplace {

    uint public serviceCount;

    struct Service {
        uint id;
        address payable seller;
        string title;
        string description;
        uint price;
        bool active;
        bool sold;
        address buyer;
    }

    mapping(uint => Service) public services;

    event ServiceCreated(
        uint id,
        address seller,
        string title,
        uint price
    );

    event ServiceUpdated(
        uint id,
        string title,
        uint price
    );

    event ServiceRemoved(
        uint id
    );

    event ServicePurchased(
        uint id,
        address buyer,
        uint price
    );

    modifier serviceExists(uint id) {
        require(id > 0 && id <= serviceCount, "Service does not exist");
        _;
    }

    modifier onlySeller(uint id) {
        require(
            services[id].seller == msg.sender,
            "Only seller can perform this action"
        );
        _;
    }

    function createService(
        string memory title,
        string memory description,
        uint price
    ) public {

        require(bytes(title).length > 0, "Title required");
        require(price > 0, "Price must be greater than zero");

        serviceCount++;

        services[serviceCount] = Service(
            serviceCount,
            payable(msg.sender),
            title,
            description,
            price,
            true,
            false,
            address(0)
        );

        emit ServiceCreated(
            serviceCount,
            msg.sender,
            title,
            price
        );
    }

    function updateService(
        uint id,
        string memory title,
        string memory description,
        uint price
    )
        public
        serviceExists(id)
        onlySeller(id)
    {

        require(services[id].active, "Inactive service");
        require(!services[id].sold, "Already sold");

        services[id].title = title;
        services[id].description = description;
        services[id].price = price;

        emit ServiceUpdated(id, title, price);
    }

    function removeService(uint id)
        public
        serviceExists(id)
        onlySeller(id)
    {

        services[id].active = false;

        emit ServiceRemoved(id);
    }

    function buyService(uint id)
        public
        payable
        serviceExists(id)
    {

        Service storage service = services[id];

        require(service.active, "Inactive");
        require(!service.sold, "Already sold");
        require(msg.sender != service.seller, "Cannot buy own service");
        require(msg.value == service.price, "Incorrect payment");

        service.sold = true;
        service.active = false;
        service.buyer = msg.sender;

        service.seller.transfer(msg.value);

        emit ServicePurchased(
            id,
            msg.sender,
            msg.value
        );
    }

    function getService(uint id)
        public
        view
        returns(Service memory)
    {
        return services[id];
    }

    function getAllServices()
        public
        view
        returns(Service[] memory)
    {
        Service[] memory list = new Service[](serviceCount);

        for(uint i = 1; i <= serviceCount; i++) {
            list[i-1] = services[i];
        }

        return list;
    }

}