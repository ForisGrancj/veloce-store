FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copy csproj and restore dependencies
COPY ["ECommerce.API.csproj", "./"]
RUN dotnet restore "./ECommerce.API.csproj"

# Copy all source files and build
COPY . .
RUN dotnet build "ECommerce.API.csproj" -c Release -o /app/build
RUN dotnet publish "ECommerce.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime image
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .

# Expose port and configure environment
ENV ASPNETCORE_URLS=http://+:5168
ENV ASPNETCORE_ENVIRONMENT=Development
EXPOSE 5168

ENTRYPOINT ["dotnet", "ECommerce.API.dll"]
