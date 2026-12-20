Rails.application.config.middleware.insert_before 0, Rack::Cors do
    allow do
      origins "http://localhost:5173"
  
      resource "/stats",
        headers: :any,
        methods: [:get]
  
      resource "/practice_sessions",
        headers: :any,
        methods: [:get, :post, :options]
    end
  end