public class program18 {
    public static void main(String[] args) {
        String s = "-123";
        int result = 0, i = 0, sign = 1;
        if(s.charAt(0) == '-') {
            sign = -1;
            i = 1;
        }
        for(; i < s.length(); i++) result = result * 10 + (s.charAt(i) - '0');
        System.out.println("Integer: " + result * sign);
    }
}
