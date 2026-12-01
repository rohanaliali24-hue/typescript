export {};
//# sourceMappingURL=index.d.ts.map



type User = {
    address?: {
        city?: string
    }
}

const user: User = {
    address: {}
};

console.log(user.address?.city?.charAt(0))




// Optional chaining i.e Array //

type User2 = {
    name: string,
}

const users: User2[] | undefined = [{ name: "22" }];

console.log(users?.[0]?.name)


// Optional chaining i.e Method Calls //

type logger = {
    log?: (msg: string) => void
}

const logger: logger = {
    log: (msg) => {
        console.log(msg)
}
}

logger.log?.('Hello World')


