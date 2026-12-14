/// <reference types="cypress" />

describe('Garage API tests', () => {
    describe('Public requests', () => {
        it('Get all brands', () => {
            cy.request('GET', 'https://qauto.forstudy.space/api/cars/brands').then((response) => {
                expect(response.status).eq(200);
                expect(response.body.data.length).eq(5);
                expect(response.body.data[0].title).eq('Audi');
            })
        })
    })

    describe('Private requests', () => {
        let sid;

        before(() => {
            cy.request('POST', 'https://qauto.forstudy.space/api/auth/signin', {
                "email": "michael.krasnovskyi+testUser1@gmail.com",
                "password": "ZSgeVQhuU3qkvlG",
            }).then((response) => {
                sid = response.headers['set-cookie'][0].split(';')[0].split('=')[1];
            })
        })

        it.only('Add Ford Fusion', () => {
            cy.request({
                url: 'https://qauto.forstudy.space/api/cars',
                method: 'POST',
                body: {
                    "carBrandId": 1,
                    "carModelId": 1,
                    "mileage": 122
                },
                headers: {
                    'Cookie': `sid=${sid}`
                }
            })
        })
        after(() => {
            cy.request({
                url: 'https://qauto.forstudy.space/api/cars',
                method: 'GET',
                headers: {
                    'Cookie': `sid=${sid}`
                }
            }).then((response) => {
                response.body.data.forEach(car => {
                    cy.request('DELETE', `https://qauto.forstudy.space/api/cars/${car.id}`);
                });
            })
        })
    })
})