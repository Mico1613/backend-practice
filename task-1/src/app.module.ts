import { Module } from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { ShippingModule } from "./shipping/shipping.module.js";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [ShippingModule, ConfigModule.forRoot({ isGlobal: true })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
