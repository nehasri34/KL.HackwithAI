from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = "dev"
    cors_origins_raw: str = "http://localhost:5173,http://127.0.0.1:5173"

    # DB: Use Supabase/Postgres in prod; falls back to sqlite locally.
    database_url: str = "sqlite+aiosqlite:///./travelgenie.db"

    # AI / Translation
    openai_api_key: str | None = None
    openai_model: str = "gpt-4.1-mini"

    google_translate_api_key: str | None = None
    google_maps_api_key: str | None = None
    openweather_api_key: str | None = None

    @property
    def cors_origins(self) -> list[str]:
        return [o.strip() for o in self.cors_origins_raw.split(",") if o.strip()]


settings = Settings()

