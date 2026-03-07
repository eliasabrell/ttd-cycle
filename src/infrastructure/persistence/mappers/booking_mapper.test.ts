import { BookingMapper } from "./booking_mapper";
import { BookingEntity } from "../entities/booking_entity";
import { PropertyEntity } from "../entities/property_entity";
import { UserEntity } from "../entities/user_entity";

describe("BookingMapper", () => {
  const createValidBookingEntity = () => {
    const guestEntity = new UserEntity();
    guestEntity.id = "g1";
    guestEntity.name = "Hóspede";

    const propertyEntity = new PropertyEntity();
    propertyEntity.id = "p1";
    propertyEntity.name = "Casa";
    propertyEntity.basePricePerNight = 100;

    const entity = new BookingEntity();
    entity.id = "b1";
    entity.guest = guestEntity;
    entity.property = propertyEntity;
    entity.startDate = new Date("2026-06-10");
    entity.endDate = new Date("2026-06-15");
    entity.guestCount = 2;
    entity.totalPrice = 500;
    entity.status = "CONFIRMED";
    
    return entity;
  };

  it("deve converter BookingEntity em Booking corretamente", () => {
    const entity = createValidBookingEntity();

    const domain = BookingMapper.toDomain(entity);

    expect(domain.getId()).toBe(entity.id);
    expect(domain.getGuestCount()).toBe(entity.guestCount);
    expect(domain.getTotalPrice()).toBe(500);
    expect(domain.getDateRange().getStartDate()).toEqual(entity.startDate);
  });

  it("deve lançar erro de validação ao faltar campos obrigatórios no BookingEntity", () => {
    const entity = new BookingEntity();
    entity.id = "b1";

    expect(() => BookingMapper.toDomain(entity)).toThrow();
  });

  it("deve converter Booking para BookingEntity corretamente", () => {
    const entity = createValidBookingEntity();
    const domain = BookingMapper.toDomain(entity);

    const persistence = BookingMapper.toPersistence(domain);

    expect(persistence.id).toBe(domain.getId());
    expect(persistence.totalPrice).toBe(domain.getTotalPrice());
    expect(persistence.status).toBe(domain.getStatus());
  });
});