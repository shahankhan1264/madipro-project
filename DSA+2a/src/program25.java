import java.util.LinkedList;

public class program25 {

    static void removeDuplicates(LinkedList<Integer> list) {

        if (list.size() <= 1) return;

        int i = 0;

        while (i < list.size() - 1) {

            if (list.get(i).equals(list.get(i + 1))) {
                list.remove(i + 1); 
            } else {
                i++;
            }
        }
    }

    public static void main(String[] args) {

        LinkedList<Integer> list = new LinkedList<>();
        list.add(1);
        list.add(1);
        list.add(2);
        list.add(3);
        list.add(3);

        removeDuplicates(list);

        System.out.println(list);
    }
}
